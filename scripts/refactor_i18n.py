import os

def replace_in_file(filepath, replacements):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    
    for old, new in replacements:
        content = content.replace(old, new)
        
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content)

# Update page.tsx
page_replacements = [
    ('export default function Home() {', 'import { useDictionary } from "@/components/DictionaryProvider";\n\nexport default function Home() {\n  const dict = useDictionary();'),
    ('ご予約はこちら', '{dict.nav.access}'),
    ('予約</span>', '{dict.nav.access.split("・")[0]}</span>'),
    ('最高級のビリヤードと絶品の食事、<br className="md:hidden"/>上質な時間をここで。', '{dict.hero.subtitle.split("\\n").map((line: string, i: number) => <span key={i}>{line}<br className="md:hidden"/></span>)}'),
    ('店舗情報を見る', '{dict.hero.cta}'),
    ('非日常を味わう極上の空間', '{dict.concept.subtitle}'),
    ('TK株式会社が運営する「THE CHILL」は、最高級のビリヤード設備と絶品の本格料理を同時に楽しめる、新しいスタイルのエンターテインメントレストランです。<br className="hidden md:block" />\n              日常の喧騒から離れ、洗練されたラグジュアリーな空間で、大切な人との特別なひとときをお過ごしください。<br className="hidden md:block" />\n              お食事のみのご利用から、貸切パーティー、アミューズメント体験まで、お客様の多様なニーズにお応えする極上のサービスを提供いたします。', 
     '{dict.concept.desc1}<br className="hidden md:block" />\n              {dict.concept.desc2}<br className="hidden md:block" />\n              {dict.concept.desc3}'),
    ('営業時間</h4>\n              <p className="text-gray-600">10:00 - 翌5:00<br/>年中無休</p>',
     '{dict.concept.hours}</h4>\n              <p className="text-gray-600 whitespace-pre-line">{dict.concept.hours_val}</p>'),
    ('アクセス</h4>\n              <p className="text-gray-600">埼玉県川口市並木3丁目13番4<br/>ダイトービル2番館203</p>',
     '{dict.concept.access}</h4>\n              <p className="text-gray-600 whitespace-pre-line">{dict.concept.access_val}</p>'),
    ('お問い合わせ</h4>\n              <p className="text-[#2A2A2A] font-bold text-xl tracking-wider">080-6789-6789</p>',
     '{dict.concept.contact}</h4>\n              <p className="text-[#2A2A2A] font-bold text-xl tracking-wider">080-6789-6789</p>'),
    ('ビリヤード空間', '{dict.gallery.subtitle}'),
    ('ビリヤード料金体系', '{dict.gallery.pricing_title}'),
    ('<span className="text-[#2A2A2A]">1名様</span>', '<span className="text-[#2A2A2A]">{dict.gallery.pricing_person}</span>'),
    ('<span>600円</span>', '<span>{dict.gallery.pricing_price}</span>'),
    ('<span className="text-xl text-gray-500">/ 1時間</span>', '<span className="text-xl text-gray-500">{dict.gallery.pricing_unit}</span>'),
    ('※最新の設備とプロ仕様のテーブルをご用意しております。', '{dict.gallery.pricing_note}'),
    ('極上の食事と美酒', '{dict.menu.subtitle}'),
    ('ご予約・店舗情報', '{dict.reservation.subtitle}'),
    ('オンライン予約', '{dict.reservation.online}'),
    ('お名前 (Name)', '{dict.reservation.name}'),
    ('電話番号 (Phone)', '{dict.reservation.phone}'),
    ('ご予約人数 (People)', '{dict.reservation.people}'),
    ('ご予約日時 (Time)', '{dict.reservation.time}'),
    ('予約を送信する', '{dict.reservation.submit}'),
    ('ご予約リクエストを送信しました', '{dict.reservation.success_title}'),
    ('担当者より折り返しご連絡させていただきます。<br />\n                    今しばらくお待ちくださいませ。',
     '{dict.reservation.success_desc.split("\\n").map((line: string, i: number) => <span key={i}>{line}<br /></span>)}'),
    ('続けて予約する', '{dict.reservation.success_btn}'),
    ('1名様</option>', '1</option>'),
    ('2名様</option>', '2</option>'),
    ('3名様</option>', '3</option>'),
    ('4名様以上</option>', '4+</option>'),
    ('住所</h5>\n                    <p className="text-gray-600">埼玉県川口市並木3丁目13番4<br/>ダイトービル2番館203</p>',
     '{dict.access.address_label}</h5>\n                    <p className="text-gray-600 whitespace-pre-line">{dict.access.address_val}</p>'),
    ('営業時間</h5>\n                    <p className="text-gray-600">10:00 - 翌5:00<br/>(年中無休)</p>',
     '{dict.access.hours_label}</h5>\n                    <p className="text-gray-600 whitespace-pre-line">{dict.access.hours_val}</p>'),
    ('電話番号</h5>\n                    <p className="text-2xl text-gold font-bold tracking-wider">080-6789-6789</p>',
     '{dict.access.phone_label}</h5>\n                    <p className="text-2xl text-gold font-bold tracking-wider">080-6789-6789</p>'),
]

replace_in_file("/Users/kimtrung/TK-nextjs/web/src/app/[lang]/page.tsx", page_replacements)

# Update company/page.tsx
company_replacements = [
    ('export default function Company() {', 'import { useDictionary } from "@/components/DictionaryProvider";\n\nexport default function Company() {\n  const dict = useDictionary();'),
    ('TK株式会社 本社ビル', '{dict.company.building_title}'),
    ('私たちTK株式会社は、エンターテインメントと飲食の融合を通じ、お客様に最高の上質空間とサービスを提供いたします。地域社会に貢献し、常に新しい価値を創造し続ける企業を目指しています。',
     '{dict.company.building_desc}'),
    ('会社情報', '{dict.company.info_title}'),
    ('>会社名<', '>{dict.company.info_name_label}<'),
    ('>TK株式会社<', '>TK株式会社<'), # Kept as requested
    ('>所在地<', '>{dict.company.info_address_label}<'),
    ('>設立<', '>{dict.company.info_date_label}<'),
    ('>資本金<', '>{dict.company.info_capital_label}<'),
    ('>代表取締役<', '>{dict.company.info_ceo_label}<'),
    ('>飲食店営業許可<', '>{dict.company.info_license_label}<'),
    ('>目的<', '>{dict.company.info_purpose_label}<'),
    ('お問い合わせ</h3>', '{dict.company.contact_title}</h3>'),
    ('ご不明な点やご相談がございましたら、下記フォームよりお気軽にお問い合わせください。', '{dict.company.contact_desc}'),
    ('お名前 (Name) ', '{dict.company.contact_name} '),
    ('メールアドレス (Email) ', '{dict.company.contact_email} '),
    ('電話番号 (Phone)', '{dict.company.contact_phone}'),
    ('お問い合わせ種別 (Inquiry Type) ', '{dict.company.contact_type} '),
    ('選択してください</option>', '{dict.company.contact_type_placeholder}</option>'),
    ('>サービスについて</option>', '>{dict.company.contact_type_option1}</option>'),
    ('>協業・取材について</option>', '>{dict.company.contact_type_option2}</option>'),
    ('>その他</option>', '>{dict.company.contact_type_option3}</option>'),
    ('お問い合わせ内容 (Message) ', '{dict.company.contact_message} '),
    ('送信する\n                </button>', '{dict.company.contact_submit}\n                </button>'),
    ('お問い合わせを送信しました', '{dict.company.contact_success_title}'),
    ('お問い合わせありがとうございます。<br />\n                  担当者より折り返しご連絡させていただきますので、今しばらくお待ちくださいませ。',
     '{dict.company.contact_success_desc.split("\\n").map((line: string, i: number) => <span key={i}>{line}<br /></span>)}'),
    ('別のお問い合わせをする', '{dict.company.contact_success_btn}'),
]

replace_in_file("/Users/kimtrung/TK-nextjs/web/src/app/[lang]/company/page.tsx", company_replacements)

# Update Footer.tsx
footer_replacements = [
    ('export default function Footer() {', 'import { useDictionary } from "./DictionaryProvider";\n\nexport default function Footer() {\n  const dict = useDictionary();'),
    ('運営: TK株式会社', '{dict.footer.company}'),
    ('〒332-0034<br />\n              埼玉県川口市並木3丁目13番4<br />\n              ダイトービル2番館203',
     '{dict.footer.address1}<br />\n              {dict.footer.address2.split("\\n").map((line: string, i: number) => <span key={i}>{line}<br /></span>)}'),
    ('© 2024 THE CHILL. All rights reserved.', '{dict.footer.rights}'),
    ('ホーム</Link>', '{dict.nav.home}</Link>'),
    ('コンセプト</Link>', '{dict.nav.concept}</Link>'),
    ('アミューズメント</Link>', '{dict.nav.gallery}</Link>'),
    ('メニュー</Link>', '{dict.nav.menu}</Link>'),
    ('予約・アクセス</Link>', '{dict.nav.access}</Link>'),
    ('会社概要</Link>', '{dict.nav.company}</Link>'),
]

replace_in_file("/Users/kimtrung/TK-nextjs/web/src/components/Footer.tsx", footer_replacements)

print("Refactored to use dictionaries.")
