import json
import os

base_dir = "/Users/kimtrung/TK-nextjs/web/src/dictionaries"

data_ja = {
    "meta_title": "THE CHILL | TK株式会社",
    "meta_desc": "埼玉県川口市の最高級ビリヤード＆エンターテインメントレストラン「THE CHILL」"
}

data_en = {
    "meta_title": "THE CHILL | TK Co., Ltd.",
    "meta_desc": "Premium billiards & entertainment restaurant 'THE CHILL' in Kawaguchi, Saitama."
}

data_vi = {
    "meta_title": "THE CHILL | Công ty TK",
    "meta_desc": "Nhà hàng giải trí & bida cao cấp 'THE CHILL' tại Kawaguchi, Saitama."
}

data_zh = {
    "meta_title": "THE CHILL | TK株式会社",
    "meta_desc": "位于埼玉县川口市的顶级台球与娱乐餐厅「THE CHILL」"
}

updates = {"ja": data_ja, "en": data_en, "vi": data_vi, "zh": data_zh}

for lang, extra in updates.items():
    filepath = os.path.join(base_dir, f"{lang}.json")
    with open(filepath, "r", encoding="utf-8") as f:
        data = json.load(f)
    
    data["meta"] = extra
    
    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

print("Updated dictionaries with metadata.")
