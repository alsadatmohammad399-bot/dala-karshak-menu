let n = 0;
const it = (name, price, photo, note) => ({ id: 'i' + ++n, name, price, photo, note });
const PHONE = '201015861991';
const PHONE_LOCAL = '010 1586 1991';
const NAME = 'دلع كرشك';
const cats = [
  { id: 'baladi', title: 'سندوتشات بلدي', items: [
    it('سندوتش كبدة بلدي', 15, 'kebda_b'), it('سندوتش سجق بلدي', 15, 'sogog_b'), it('رغيف حواوشي', 15, 'hawawshi'),
    it('سندوتش كفتة بلدي', 20, 'kofta_b'), it('سندوتش سجق مدخن', 20, 'smoked') ] },
  { id: 'fino', title: 'سندوتشات فينو', items: [
    it('سندوتش كبدة فينو', 20, 'kebda_f'), it('سندوتش سجق فينو', 20, 'sogog_f'), it('سندوتش كفتة فينو', 25, 'kofta_f') ] },
  { id: 'extra', title: 'إضافات', items: [ it('ثمن كبدة', 60, 'kebda_tmn'), it('علبة طحينة', 5, 'tahini') ] },
];
