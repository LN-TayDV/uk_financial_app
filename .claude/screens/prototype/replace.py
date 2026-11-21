p='src/views/cfn/004/a/cfn004.test.ts'
s=open(p,encoding='utf-8').read()
old="expect(t('inflow')).toBe('D??ng ti??\u0081n v???o')"
new="expect(t('inflow')).toBe('D?ng ti?n v?o')"
print('found old:', old in s)
s=s.replace(old,new)
open(p,'w',encoding='utf-8').write(s)
