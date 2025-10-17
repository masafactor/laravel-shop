// resources/js/Pages/Profile/Partials/UpdateProfileInformationForm.jsx
import { useForm, usePage } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useEffect, useMemo, useRef } from 'react';

// 47都道府県
const PREFS = [
  '北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県',
  '茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県',
  '新潟県','富山県','石川県','福井県','山梨県','長野県',
  '岐阜県','静岡県','愛知県','三重県',
  '滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県',
  '鳥取県','島根県','岡山県','広島県','山口県',
  '徳島県','香川県','愛媛県','高知県',
  '福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県',
];

export default function UpdateProfileInformation({ mustVerifyEmail, status, className = '' }) {
  const user = usePage().props.auth.user;

  const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    postal_code: user.postal_code || '',
    prefecture: user.prefecture || '',
    address1: user.address1 || '', // 市区町村・番地
    address2: user.address2 || '', // 建物名等
  });

  // --- 郵便番号→住所自動入力（zipcloud） ---
  const delay = useRef(null);
  const onChangePostal = (v) => {
    // 半角数字とハイフンだけにする & ハイフン整形
    const digits = (v || '').replace(/[^\d]/g, '').slice(0,7);
    const pretty = digits.length >= 7 ? `${digits.slice(0,3)}-${digits.slice(3)}` : digits;
    setData('postal_code', pretty);

    // 7桁になったら検索（300msデバウンス）
    if (delay.current) clearTimeout(delay.current);
        if (digits.length === 7) {
        delay.current = setTimeout(async () => {
            try {
            const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${digits}`);
            const json = await res.json();
            if (json?.results?.length) {
                const r = json.results[0]; // {address1: 都道府県, address2: 市区町村, address3: 町域}

                setData(prev => ({
                ...prev,
                prefecture: r.address1,                                     // ← ここを常に上書き
                // 市区町村+町域は、手入力を壊さないよう「空のときだけ」セット
                address1: prev.address1 ? prev.address1 : `${r.address2}${r.address3}`,
                }));
            }
            } catch {}
        }, 300);
        }
  };

  const submit = (e) => {
    e.preventDefault();
    patch(route('profile.update'));
  };

  return (
    <section className={className}>
      <header>
        <h2 className="text-lg font-medium text-gray-900">Profile Information</h2>
        <p className="mt-1 text-sm text-gray-600">
          連絡先と配送先情報を更新します。
        </p>
      </header>

      <form onSubmit={submit} className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* 名前 */}
        <div className="md:col-span-1">
          <InputLabel htmlFor="name" value="Name" />
          <TextInput id="name" className="mt-1 block w-full"
            value={data.name} onChange={(e)=>setData('name', e.target.value)} required />
          <InputError message={errors.name} className="mt-2" />
        </div>

        {/* メール */}
        <div className="md:col-span-1">
          <InputLabel htmlFor="email" value="Email" />
          <TextInput id="email" type="email" className="mt-1 block w-full"
            value={data.email} onChange={(e)=>setData('email', e.target.value)} required />
          <InputError message={errors.email} className="mt-2" />
        </div>

        {/* 電話 */}
        <div className="md:col-span-1">
          <InputLabel htmlFor="phone" value="Phone" />
          <TextInput id="phone" className="mt-1 block w-full"
            value={data.phone} onChange={(e)=>setData('phone', e.target.value)} placeholder="090-1234-5678" />
          <InputError message={errors.phone} className="mt-2" />
        </div>

        {/* 郵便番号 */}
        <div className="md:col-span-1">
          <InputLabel htmlFor="postal_code" value="Postal Code" />
          <TextInput id="postal_code" className="mt-1 block w-full"
            value={data.postal_code} onChange={(e)=>onChangePostal(e.target.value)}
            placeholder="123-4567" />
          <InputError message={errors.postal_code} className="mt-2" />
        </div>

        {/* 都道府県（セレクト） */}
        <div className="md:col-span-1">
          <InputLabel htmlFor="prefecture" value="Prefecture" />
          <select
            id="prefecture"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            value={data.prefecture}
            onChange={(e)=>setData('prefecture', e.target.value)}
          >
            <option value="">選択してください</option>
            {PREFS.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <InputError message={errors.prefecture} className="mt-2" />
        </div>

        {/* 市区町村・番地 */}
        <div className="md:col-span-1">
          <InputLabel htmlFor="address1" value="Address 1（市区町村・番地）" />
          <TextInput id="address1" className="mt-1 block w-full"
            value={data.address1} onChange={(e)=>setData('address1', e.target.value)}
            placeholder="大阪市北区梅田1-1-1" />
          <InputError message={errors.address1} className="mt-2" />
        </div>

        {/* 建物名等 */}
        <div className="md:col-span-2">
          <InputLabel htmlFor="address2" value="Address 2（建物名・部屋番号 任意）" />
          <TextInput id="address2" className="mt-1 block w-full"
            value={data.address2} onChange={(e)=>setData('address2', e.target.value)} />
          <InputError message={errors.address2} className="mt-2" />
        </div>

        <div className="md:col-span-2 flex items-center gap-4">
          <PrimaryButton disabled={processing}>Save</PrimaryButton>
          {recentlySuccessful && <p className="text-sm text-gray-600">Saved.</p>}
        </div>
      </form>
    </section>
  );
}
