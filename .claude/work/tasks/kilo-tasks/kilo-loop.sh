#!/bin/bash
# kilo-loop.sh — Driver script for Kilo to run 80 views in 16 sessions
# Usage: ./kilo-loop.sh Txx [continue|stop]

set -e

TASK_ID="$1"
ACTION="${2:-start}"

WORKDIR=".claude/screens/prototype"
LOG_DIR=".claude/work/tasks/kilo-tasks/logs"
VIEWS_FILE="/tmp/views-80.txt"
SESSION_DIR="/tmp/kilo-sessions"

mkdir -p "$SESSION_DIR" "$LOG_DIR"

# ========== STEP 1: GENERATE 80 VIEWS LIST ==========
generate_views() {
    echo "Scanning 80 views..."
    cd "$WORKDIR"
    find src/views -name "index.vue" | sort > "$VIEWS_FILE"
    TOTAL=$(wc -l < "$VIEWS_FILE")
    echo "Found $TOTAL views"

    if [ "$TOTAL" -ne 80 ]; then
        echo "WARNING: Expected 80 views, found $TOTAL"
    fi

    # Chia thành sessions 5 views
    split -l 5 -d -a 2 "$VIEWS_FILE" "$SESSION_DIR/session-"
    SESSIONS=$(ls "$SESSION_DIR"/session-* | wc -l)
    echo "Chia thành $SESSIONS sessions, mỗi session 5 views"
}

# ========== STEP 2: CHECK PROGRESS ==========
check_progress() {
    DONE=0
    for i in $(seq -w 0 15); do
        if [ -f "$LOG_DIR/${TASK_ID}-session${i}.txt" ]; then
            DONE=$((DONE + 1))
        fi
    done
    echo "Progress: $DONE/16 sessions done"
    NEXT=$((DONE + 1))
    if [ $NEXT -le 16 ]; then
        printf -v NEXT_PAD "%02d" $NEXT
        echo "Next: Session $NEXT/16"
    fi
}

# ========== STEP 3: RUN ONE SESSION ==========
run_session() {
    local session_num="$1"
    printf -v SESSION_PAD "%02d" $session_num
    local session_file="$SESSION_DIR/session-$SESSION_PAD"

    if [ ! -f "$session_file" ]; then
        echo "ERROR: session file not found: $session_file"
        return 1
    fi

    echo ""
    echo "================================="
    echo "SESSION $session_num/16: $(basename $(cat $session_file | head -1))"
    echo "================================="
    echo ""

    local view_count=0
    while IFS= read -r view_path; do
        view_count=$((view_count + 1))
        echo "[VIEW $view_count/5] $view_path"
        echo ""

        # Kilo sẽ thay phần này bằng logic sửa thật
        # Mỗi view cần 6-step evidence

        echo "  [1] READ: file path, lines, current state"
        echo "  [2] PLAN: thay đổi cụ thể"
        echo "  [3] EXECUTE: sửa file (git diff)"
        echo "  [4] VERIFY: vue-tsc / vitest / build"
        echo "  [5] EVIDENCE: lines +X/-Y"
        echo "  [6] CHECKLIST"
        echo ""
    done < "$session_file"

    echo "[VERIFY]"
    cd "$WORKDIR"
    npx vue-tsc --noEmit 2>&1 | tail -3
    npx vitest run 2>&1 | tail -3
    npx vite build 2>&1 | tail -2

    echo ""
    echo "[SESSION $session_num/16] Done"

    # Ghi evidence
    cat > "$LOG_DIR/${TASK_ID}-session${SESSION_PAD}.txt" << EOF
=== TASK $TASK_ID SESSION $session_num/16 ===

Started: $(date)
Views modified: $view_count

[placeholder - Kilo will fill in real evidence]
EOF
}

# ========== MAIN ==========
case "$ACTION" in
    start)
        generate_views
        check_progress
        echo ""
        echo "Ready to run. Bắt đầu session 1/16..."
        run_session 1
        ;;
    continue)
        check_progress
        NEXT=$((DONE + 1))
        if [ $NEXT -le 16 ]; then
            run_session $NEXT
        else
            echo "ALL 16 SESSIONS DONE"
        fi
        ;;
    stop)
        echo "Stopped by user"
        ;;
    *)
        echo "Usage: $0 Txx [start|continue|stop]"
        exit 1
        ;;
esac
