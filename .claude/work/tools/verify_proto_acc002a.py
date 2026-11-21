import io

p = '.claude/screens/prototype/src/views/acc/002/a/acc002.vm.ts'
s = io.open(p, encoding='utf-8').read()
print('has 70:', 'ACC002A_70' in s)
print('has garbage:', 'numeric_prefix' in s, 'step-3 migration' in s)
print('count ACC002A_:', s.count('ACC002A_'))
print('tail:', s[s.index('export const i18n = {'):s.index('export const i18n = {') + 120].replace('\n', ' | '))