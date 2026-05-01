import os
import json

base_dir = "/Users/kimtrung/TK-nextjs/web/src/dictionaries"
os.makedirs(base_dir, exist_ok=True)

dict_ja = {
  "nav": {
    "home": "ホーム",
    "concept": "コンセプト",
    "gallery": "アミューズメント",
    "menu": "メニュー",
    "access": "予約・アクセス",
    "company": "会社概要"
  },
  "hero": {
    "title": "THE CHILL",
    "subtitle": "最高級のビリヤードと絶品の食事、\n上質な時間をここで。",
    "cta": "店舗情報を見る"
  },
  "concept": {
    "title": "CONCEPT",
    "subtitle": "非日常を味わう極上の空間",
    "desc1": "TK株式会社が運営する「THE CHILL」は、最高級のビリヤード設備と絶品の本格料理を同時に楽しめる、新しいスタイルのエンターテインメントレストランです。",
    "desc2": "日常の喧騒から離れ、洗練されたラグジュアリーな空間で、大切な人との特別なひとときをお過ごしください。",
    "desc3": "お食事のみのご利用から、貸切パーティー、アミューズメント体験まで、お客様の多様なニーズにお応えする極上のサービスを提供いたします。",
    "hours": "営業時間",
    "hours_val": "10:00 - 翌5:00\n年中無休",
    "access": "アクセス",
    "access_val": "埼玉県川口市並木3丁目13番4\nダイトービル2番館203",
    "contact": "お問い合わせ"
  },
  "gallery": {
    "title": "AMUSEMENT",
    "subtitle": "ビリヤード空間",
    "pricing_title": "ビリヤード料金体系",
    "pricing_person": "1名様",
    "pricing_price": "600円",
    "pricing_unit": "/ 1時間",
    "pricing_note": "※最新の設備とプロ仕様のテーブルをご用意しております。"
  },
  "menu": {
    "title": "MENU",
    "subtitle": "極上の食事と美酒"
  },
  "reservation": {
    "title": "RESERVATION & ACCESS",
    "subtitle": "ご予約・店舗情報",
    "online": "オンライン予約",
    "name": "お名前 (Name)",
    "phone": "電話番号 (Phone)",
    "people": "ご予約人数 (People)",
    "time": "ご予約日時 (Time)",
    "submit": "予約を送信する",
    "success_title": "ご予約リクエストを送信しました",
    "success_desc": "担当者より折り返しご連絡させていただきます。\n今しばらくお待ちくださいませ。",
    "success_btn": "続けて予約する"
  },
  "access": {
    "address_label": "住所",
    "address_val": "埼玉県川口市並木3丁目13番4\nダイトービル2番館203",
    "hours_label": "営業時間",
    "hours_val": "10:00 - 翌5:00\n(年中無休)",
    "phone_label": "電話番号"
  },
  "company": {
    "title": "COMPANY",
    "breadcrumb_home": "ホーム",
    "breadcrumb_company": "会社概要",
    "building_title": "TK株式会社 本社ビル",
    "building_desc": "私たちTK株式会社は、エンターテインメントと飲食の融合を通じ、お客様に最高の上質空間とサービスを提供いたします。地域社会に貢献し、常に新しい価値を創造し続ける企業を目指しています。",
    "info_title": "会社情報",
    "info_name_label": "会社名",
    "info_name": "TK株式会社",
    "info_address_label": "所在地",
    "info_address": "〒332-0034\n埼玉県川口市並木3丁目13番4 ダイトービル2番館203",
    "info_date_label": "設立",
    "info_date": "令和５年12月２５日",
    "info_capital_label": "資本金",
    "info_capital": "900万円",
    "info_ceo_label": "代表取締役",
    "info_ceo": "中里 嘉孝",
    "info_license_label": "飲食店営業許可",
    "info_license": "埼玉県川口市指令保衛食 第2310647号",
    "info_purpose_label": "目的",
    "contact_title": "お問い合わせ",
    "contact_desc": "ご不明な点やご相談がございましたら、下記フォームよりお気軽にお問い合わせください。",
    "contact_name": "お名前 (Name)",
    "contact_email": "メールアドレス (Email)",
    "contact_phone": "電話番号 (Phone)",
    "contact_type": "お問い合わせ種別 (Inquiry Type)",
    "contact_type_placeholder": "選択してください",
    "contact_type_option1": "サービスについて",
    "contact_type_option2": "協業・取材について",
    "contact_type_option3": "その他",
    "contact_message": "お問い合わせ内容 (Message)",
    "contact_submit": "送信する",
    "contact_success_title": "お問い合わせを送信しました",
    "contact_success_desc": "お問い合わせありがとうございます。\n担当者より折り返しご連絡させていただきますので、今しばらくお待ちくださいませ。",
    "contact_success_btn": "別のお問い合わせをする"
  },
  "footer": {
    "company": "運営: TK株式会社",
    "address1": "〒332-0034",
    "address2": "埼玉県川口市並木3丁目13番4\nダイトービル2番館203",
    "rights": "© 2024 THE CHILL. All rights reserved."
  },
  "lang": {
    "prompt_msg": "Are you reading in English? Do you want to switch the website language to English?",
    "yes": "Yes, switch language",
    "no": "No, keep Japanese"
  }
}

dict_en = {
  "nav": {
    "home": "Home",
    "concept": "Concept",
    "gallery": "Amusement",
    "menu": "Menu",
    "access": "Reservation",
    "company": "Company"
  },
  "hero": {
    "title": "THE CHILL",
    "subtitle": "Premium billiards and exquisite dining.\nExperience quality time here.",
    "cta": "View Store Info"
  },
  "concept": {
    "title": "CONCEPT",
    "subtitle": "An Extraordinary Premium Space",
    "desc1": "Operated by TK Co., Ltd., 'THE CHILL' is a new style entertainment restaurant where you can enjoy premium billiards and authentic cuisine simultaneously.",
    "desc2": "Escape the daily hustle and bustle, and spend a special moment with your loved ones in a sophisticated luxury space.",
    "desc3": "From dining to private parties and amusement experiences, we offer premium services to meet our customers' diverse needs.",
    "hours": "Business Hours",
    "hours_val": "10:00 - 05:00\nOpen year-round",
    "access": "Access",
    "access_val": "3-13-4 Namiki, Kawaguchi, Saitama\nDaito Building 2-203",
    "contact": "Contact"
  },
  "gallery": {
    "title": "AMUSEMENT",
    "subtitle": "Billiards Space",
    "pricing_title": "Billiards Pricing",
    "pricing_person": "1 Person",
    "pricing_price": "¥600",
    "pricing_unit": "/ hour",
    "pricing_note": "* We provide the latest equipment and professional tables."
  },
  "menu": {
    "title": "MENU",
    "subtitle": "Exquisite Food & Drinks"
  },
  "reservation": {
    "title": "RESERVATION & ACCESS",
    "subtitle": "Booking & Store Info",
    "online": "Online Reservation",
    "name": "Name",
    "phone": "Phone",
    "people": "Number of People",
    "time": "Date & Time",
    "submit": "Submit Reservation",
    "success_title": "Reservation Request Sent",
    "success_desc": "Our staff will contact you shortly.\nPlease wait a moment.",
    "success_btn": "Make Another Reservation"
  },
  "access": {
    "address_label": "Address",
    "address_val": "3-13-4 Namiki, Kawaguchi, Saitama\nDaito Building 2-203",
    "hours_label": "Business Hours",
    "hours_val": "10:00 - 05:00\n(Open year-round)",
    "phone_label": "Phone"
  },
  "company": {
    "title": "COMPANY",
    "breadcrumb_home": "Home",
    "breadcrumb_company": "Company Profile",
    "building_title": "TK Co., Ltd. Headquarters",
    "building_desc": "Through the fusion of entertainment and dining, TK Co., Ltd. provides customers with the highest quality space and services. We aim to be a company that contributes to the local community and constantly creates new value.",
    "info_title": "Company Information",
    "info_name_label": "Company Name",
    "info_name": "TK株式会社", 
    "info_address_label": "Location",
    "info_address": "〒332-0034\n埼玉県川口市並木3丁目13番4 ダイトービル2番館203",
    "info_date_label": "Established",
    "info_date": "令和５年12月２５日",
    "info_capital_label": "Capital",
    "info_capital": "900万円",
    "info_ceo_label": "CEO",
    "info_ceo": "中里 嘉孝",
    "info_license_label": "Restaurant License",
    "info_license": "埼玉県川口市指令保衛食 第2310647号",
    "info_purpose_label": "Purpose",
    "contact_title": "Contact Us",
    "contact_desc": "If you have any questions or consultations, please feel free to contact us using the form below.",
    "contact_name": "Name",
    "contact_email": "Email",
    "contact_phone": "Phone",
    "contact_type": "Inquiry Type",
    "contact_type_placeholder": "Please select",
    "contact_type_option1": "About Services",
    "contact_type_option2": "Partnerships/Interviews",
    "contact_type_option3": "Other",
    "contact_message": "Message",
    "contact_submit": "Send Message",
    "contact_success_title": "Message Sent Successfully",
    "contact_success_desc": "Thank you for your inquiry.\nOur representative will get back to you shortly.",
    "contact_success_btn": "Send Another Message"
  },
  "footer": {
    "company": "Operated by: TK Co., Ltd.",
    "address1": "〒332-0034",
    "address2": "3-13-4 Namiki, Kawaguchi, Saitama\nDaito Building 2-203",
    "rights": "© 2024 THE CHILL. All rights reserved."
  },
  "lang": {
    "prompt_msg": "It looks like your browser language is English. Do you want to switch the website language to English?",
    "yes": "Yes, switch language",
    "no": "No, keep Japanese"
  }
}

dict_vi = {
  "nav": {
    "home": "Trang chủ",
    "concept": "Concept",
    "gallery": "Giải trí",
    "menu": "Thực đơn",
    "access": "Đặt bàn",
    "company": "Công ty"
  },
  "hero": {
    "title": "THE CHILL",
    "subtitle": "Bida cao cấp & Ẩm thực tuyệt hảo.\nTrải nghiệm những khoảnh khắc thượng lưu.",
    "cta": "Xem thông tin"
  },
  "concept": {
    "title": "CONCEPT",
    "subtitle": "Không Gian Thượng Lưu Khác Biệt",
    "desc1": "Được vận hành bởi TK Co., Ltd., 'THE CHILL' là nhà hàng giải trí phong cách mới, nơi bạn có thể đồng thời tận hưởng cơ sở vật chất bida cao cấp và ẩm thực đích thực.",
    "desc2": "Tránh xa sự hối hả của thường nhật, hãy dành những phút giây đặc biệt bên người thân yêu trong một không gian sang trọng và tinh tế.",
    "desc3": "Từ bữa ăn thông thường đến tiệc riêng tư hay trải nghiệm giải trí, chúng tôi cung cấp dịch vụ cao cấp đáp ứng mọi nhu cầu đa dạng của khách hàng.",
    "hours": "Giờ mở cửa",
    "hours_val": "10:00 - 05:00\nMở cửa quanh năm",
    "access": "Địa chỉ",
    "access_val": "3-13-4 Namiki, Kawaguchi, Saitama\nDaito Building 2-203",
    "contact": "Liên hệ"
  },
  "gallery": {
    "title": "AMUSEMENT",
    "subtitle": "Không gian Bida",
    "pricing_title": "Bảng giá Bida",
    "pricing_person": "1 Người",
    "pricing_price": "600 Yên",
    "pricing_unit": "/ giờ",
    "pricing_note": "* Chúng tôi cung cấp thiết bị hiện đại và bàn chuẩn chuyên nghiệp."
  },
  "menu": {
    "title": "MENU",
    "subtitle": "Ẩm Thực & Đồ Uống Tuyệt Hảo"
  },
  "reservation": {
    "title": "RESERVATION & ACCESS",
    "subtitle": "Đặt bàn & Thông tin",
    "online": "Đặt bàn Trực tuyến",
    "name": "Họ và Tên",
    "phone": "Số điện thoại",
    "people": "Số người",
    "time": "Thời gian",
    "submit": "Gửi Yêu Cầu",
    "success_title": "Đã gửi yêu cầu đặt bàn",
    "success_desc": "Nhân viên của chúng tôi sẽ liên hệ lại với bạn sớm nhất.\nVui lòng đợi trong giây lát.",
    "success_btn": "Đặt thêm bàn khác"
  },
  "access": {
    "address_label": "Địa chỉ",
    "address_val": "3-13-4 Namiki, Kawaguchi, Saitama\nDaito Building 2-203",
    "hours_label": "Giờ mở cửa",
    "hours_val": "10:00 - 05:00\n(Mở cửa quanh năm)",
    "phone_label": "Điện thoại"
  },
  "company": {
    "title": "COMPANY",
    "breadcrumb_home": "Trang chủ",
    "breadcrumb_company": "Thông tin công ty",
    "building_title": "Trụ sở TK Co., Ltd.",
    "building_desc": "Thông qua sự kết hợp giữa giải trí và ẩm thực, TK Co., Ltd. mang đến cho khách hàng không gian và dịch vụ chất lượng cao nhất. Chúng tôi hướng tới việc trở thành một doanh nghiệp đóng góp cho cộng đồng và không ngừng tạo ra những giá trị mới.",
    "info_title": "Thông Tin Công Ty",
    "info_name_label": "Tên công ty",
    "info_name": "TK株式会社",
    "info_address_label": "Trụ sở",
    "info_address": "〒332-0034\n埼玉県川口市並木3丁目13番4 ダイトービル2番館203",
    "info_date_label": "Thành lập",
    "info_date": "令和５年12月２５日",
    "info_capital_label": "Vốn điều lệ",
    "info_capital": "900万円",
    "info_ceo_label": "Giám đốc",
    "info_ceo": "中里 嘉孝",
    "info_license_label": "Giấy phép kinh doanh",
    "info_license": "埼玉県川口市指令保衛食 第2310647号",
    "info_purpose_label": "Ngành nghề",
    "contact_title": "Liên hệ với chúng tôi",
    "contact_desc": "Nếu bạn có bất kỳ câu hỏi hay cần tư vấn, vui lòng liên hệ với chúng tôi qua biểu mẫu dưới đây.",
    "contact_name": "Họ và Tên",
    "contact_email": "Email",
    "contact_phone": "Số điện thoại",
    "contact_type": "Loại yêu cầu",
    "contact_type_placeholder": "Vui lòng chọn",
    "contact_type_option1": "Về dịch vụ",
    "contact_type_option2": "Hợp tác/Phỏng vấn",
    "contact_type_option3": "Khác",
    "contact_message": "Nội dung tin nhắn",
    "contact_submit": "Gửi Tin Nhắn",
    "contact_success_title": "Đã gửi tin nhắn thành công",
    "contact_success_desc": "Cảm ơn bạn đã liên hệ.\nĐại diện của chúng tôi sẽ phản hồi bạn trong thời gian sớm nhất.",
    "contact_success_btn": "Gửi tin nhắn khác"
  },
  "footer": {
    "company": "Vận hành bởi: TK Co., Ltd.",
    "address1": "〒332-0034",
    "address2": "3-13-4 Namiki, Kawaguchi, Saitama\nDaito Building 2-203",
    "rights": "© 2024 THE CHILL. Bảo lưu mọi quyền."
  },
  "lang": {
    "prompt_msg": "Có vẻ như trình duyệt của bạn đang dùng Tiếng Việt. Bạn có muốn chuyển ngôn ngữ trang web sang Tiếng Việt không?",
    "yes": "Có, chuyển ngôn ngữ",
    "no": "Không, giữ nguyên"
  }
}

dict_zh = {
  "nav": {
    "home": "首页",
    "concept": "概念",
    "gallery": "娱乐",
    "menu": "菜单",
    "access": "预约",
    "company": "公司"
  },
  "hero": {
    "title": "THE CHILL",
    "subtitle": "顶级台球与绝佳美食。\n在这里体验高品质时光。",
    "cta": "查看店铺信息"
  },
  "concept": {
    "title": "CONCEPT",
    "subtitle": "体验非日常的顶级空间",
    "desc1": "由 TK 株式会社运营的「THE CHILL」是一家新型态的娱乐餐厅，您可在此同时享受顶级的台球设施和正宗的美食。",
    "desc2": "远离日常的喧嚣，在精致奢华的空间中，与重要的人共度特别的时光。",
    "desc3": "从纯粹的用餐到包场派对、娱乐体验，我们提供满足客户多样化需求的顶级服务。",
    "hours": "营业时间",
    "hours_val": "10:00 - 05:00\n全年无休",
    "access": "地址",
    "access_val": "埼玉县川口市并木3丁目13番4\nDaito Building 2-203",
    "contact": "联系方式"
  },
  "gallery": {
    "title": "AMUSEMENT",
    "subtitle": "台球空间",
    "pricing_title": "台球收费标准",
    "pricing_person": "1人",
    "pricing_price": "600日元",
    "pricing_unit": "/ 小时",
    "pricing_note": "※ 我们提供最新的设备和专业的球桌。"
  },
  "menu": {
    "title": "MENU",
    "subtitle": "极致的美食与美酒"
  },
  "reservation": {
    "title": "RESERVATION & ACCESS",
    "subtitle": "预约与店铺信息",
    "online": "在线预约",
    "name": "姓名",
    "phone": "电话号码",
    "people": "预约人数",
    "time": "预约时间",
    "submit": "提交预约",
    "success_title": "预约请求已发送",
    "success_desc": "我们的工作人员会尽快与您联系。\n请稍候。",
    "success_btn": "进行其他预约"
  },
  "access": {
    "address_label": "地址",
    "address_val": "埼玉县川口市并木3丁目13番4\nDaito Building 2-203",
    "hours_label": "营业时间",
    "hours_val": "10:00 - 05:00\n(全年无休)",
    "phone_label": "电话"
  },
  "company": {
    "title": "COMPANY",
    "breadcrumb_home": "首页",
    "breadcrumb_company": "公司简介",
    "building_title": "TK 株式会社 总部大楼",
    "building_desc": "通过娱乐与餐饮的融合，TK 株式会社为客户提供最高品质的空间与服务。我们致力于成为一家为当地社会做出贡献并不断创造新价值的企业。",
    "info_title": "公司信息",
    "info_name_label": "公司名称",
    "info_name": "TK株式会社",
    "info_address_label": "所在地",
    "info_address": "〒332-0034\n埼玉県川口市並木3丁目13番4 ダイトービル2番館203",
    "info_date_label": "成立时间",
    "info_date": "令和５年12月２５日",
    "info_capital_label": "资本金",
    "info_capital": "900万円",
    "info_ceo_label": "代表董事",
    "info_ceo": "中里 嘉孝",
    "info_license_label": "餐饮营业许可",
    "info_license": "埼玉県川口市指令保衛食 第2310647号",
    "info_purpose_label": "业务范围",
    "contact_title": "联系我们",
    "contact_desc": "如果您有任何问题或需要咨询，请通过以下表单随时与我们联系。",
    "contact_name": "姓名",
    "contact_email": "电子邮箱",
    "contact_phone": "电话号码",
    "contact_type": "咨询类型",
    "contact_type_placeholder": "请选择",
    "contact_type_option1": "关于服务",
    "contact_type_option2": "合作/采访",
    "contact_type_option3": "其他",
    "contact_message": "留言内容",
    "contact_submit": "发送消息",
    "contact_success_title": "消息已成功发送",
    "contact_success_desc": "感谢您的咨询。\n我们的代表将尽快回复您。",
    "contact_success_btn": "发送其他消息"
  },
  "footer": {
    "company": "运营: TK 株式会社",
    "address1": "〒332-0034",
    "address2": "埼玉县川口市并木3丁目13番4\nDaito Building 2-203",
    "rights": "© 2024 THE CHILL. 保留所有权利。"
  },
  "lang": {
    "prompt_msg": "您似乎使用的是中文浏览器。您想将网站语言切换为中文吗？",
    "yes": "是的，切换语言",
    "no": "不，保留日语"
  }
}

for lang, data in [("ja", dict_ja), ("en", dict_en), ("vi", dict_vi), ("zh", dict_zh)]:
    with open(f"{base_dir}/{lang}.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

print("Dictionaries created successfully.")
