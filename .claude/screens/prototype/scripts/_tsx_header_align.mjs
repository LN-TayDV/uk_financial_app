import {readFileSync, writeFileSync} from 'node:fs'
const P = 'src/views/tsx/tsx.shared.css'
let s = readFileSync(P, 'utf8')

// 1) header-right: các hàng trong cột phải thẳng hàng trái (không lệch răm cưa)
const old = `.tsx-shared-header-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
}`
const fresh = `.tsx-shared-header-right {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    min-width: 0;
}`
if (!s.includes(old)) throw new Error('header-right anchor missing')
s = s.replace(old, fresh)

// 2) Z-CMD: tiêu đề và cột phải cùng đỉnh
s = s.replace(`.tsx-shared-cmd {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;`, `.tsx-shared-cmd {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--space-xl);`)

// 3) grid-2: 1 cột ở 768–1199px theo thiết kế §9
const g2 = `.tsx-shared-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}`
const g2new = `.tsx-shared-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

@media (max-width: 1199px) {
    .tsx-shared-grid-2 {
        grid-template-columns: 1fr;
    }
}`
if (!s.includes(g2)) throw new Error('grid-2 anchor missing')
s = s.replace(g2, g2new)

writeFileSync(P, s, 'utf8')
console.log('OK — header alignment + responsive grid fixed')
