"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Send } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

import { useDictionary } from "@/components/DictionaryProvider";

export default function Company() {
  const dict = useDictionary();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };
  return (
    <main className="flex min-h-screen flex-col items-center bg-[#FAF9F6] text-foreground">
      {/* Navigation */}
      <Header />

      {/* Hero Section */}
      <section className="w-full pt-32 pb-16 bg-white border-b border-black/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#2A2A2A] mb-4 tracking-widest">COMPANY</h1>
          <p className="text-gold font-bold tracking-[0.3em] text-sm">会社概要</p>
        </div>
      </section>

      {/* Building & Intro */}
      <section className="w-full py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg border border-black/5">
              <Image 
                src="/images/buding.webp"
                alt="TK Building"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#2A2A2A] mb-6">TK株式会社について</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                埼玉県川口市を拠点とし、「THE CHILL」をはじめとする飲食店およびアミューズメント施設の運営を行っております。<br/><br/>
                お客様に非日常の極上空間と、安心・安全なサービスを提供するため、法令を遵守し、地域社会に貢献する企業を目指しています。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Info Table */}
      <section className="w-full py-16 bg-white px-4 border-y border-black/5">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-[#2A2A2A] mb-10 text-center border-b border-gray-200 pb-4">{dict.company.info_title}</h3>
          
          <div className="bg-[#FAF9F6] rounded-xl p-8 border border-gray-100 shadow-sm">
            <table className="w-full text-left border-collapse">
              <tbody>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-4 w-1/3 text-gray-500 font-medium align-top">{dict.company.info_name_label}</th>
                  <td className="py-4 px-4 text-[#2A2A2A] font-bold">TK株式会社</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-4 w-1/3 text-gray-500 font-medium align-top">{dict.company.info_date_label}</th>
                  <td className="py-4 px-4 text-[#2A2A2A]">令和5年12月25日</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-4 w-1/3 text-gray-500 font-medium align-top">{dict.company.info_capital_label}</th>
                  <td className="py-4 px-4 text-[#2A2A2A]">900万円</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-4 w-1/3 text-gray-500 font-medium align-top">{dict.company.info_address_label}</th>
                  <td className="py-4 px-4 text-[#2A2A2A]">〒332-0034<br/>埼玉県川口市並木3丁目13番4<br/>ダイトービル2番館203</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-4 w-1/3 text-gray-500 font-medium align-top">電話番号 (TEL)</th>
                  <td className="py-4 px-4 text-[#2A2A2A]">080-0789-0789</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-4 w-1/3 text-gray-500 font-medium align-top">メール (Email)</th>
                  <td className="py-4 px-4 text-[#2A2A2A]">tkkabushiki6789@gmail.com</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-4 w-1/3 text-gray-500 font-medium align-top">運営店舗</th>
                  <td className="py-4 px-4 text-[#2A2A2A]">THE CHILL</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-4 w-1/3 text-gray-500 font-medium align-top">許認可</th>
                  <td className="py-4 px-4 text-[#2A2A2A]">飲食店営業許可: 埼玉県川口市指令保衛食 第2310647号</td>
                </tr>
                <tr>
                  <th className="py-4 px-4 w-1/3 text-gray-500 font-medium align-top">目的（事業内容）</th>
                  <td className="py-4 px-4 text-[#2A2A2A] text-sm leading-relaxed">
                    <ol className="list-decimal pl-4 space-y-2">
                      <li>
                        下記に掲げる店舗又は施設の企画、設計、施工、システム開発、運営及び管理業務
                        <ul className="list-none pl-2 mt-1 space-y-1 text-gray-600">
                          <li>（１）インターネットカフェ等の複合カフェ（コミック・雑誌の備え置き、インターネット設備、カラオケ、ビリヤード・ダーツ等のゲーム設備等の多目的設備を備えた喫茶・レストラン）</li>
                          <li>（２）食堂、喫茶店及び居酒屋等の飲食店</li>
                        </ul>
                      </li>
                      <li>エステティックサロン、ネイルサロン、メイクアップサロン、ヘアサロン、ビューティーサロン及びアロマテラピー店の経営、管理、技術の開発並びにこれらに関する知識、技術の指導及びコンサルタント業務</li>
                      <li>不動産の売買、仲介、斡旋、賃貸及び管理</li>
                      <li>オフィスの内装工事</li>
                      <li>貿易業</li>
                      <li>買物代行業務</li>
                      <li>SIMカード販売取次、携帯電話販売取次、電気事業法に定める電気通信サービス、放送サービス、インターネット回線及び電話回線等の利用等加入募集並びに代理店・営業代行業務</li>
                      <li>電気通信機器等販売</li>
                      <li>ＩＴ営業</li>
                      <li>日本企業の海外進出のためのサポート及びコンサルティング業務</li>
                      <li>ＯＥＭコンサルティング業務</li>
                      <li>飲料品・飲料水・野菜・果物の卸売及び小売業、生鮮食品、保存商品、加工商品、清涼飲料水、お酒などの輸出入並びに販売</li>
                      <li>貨物利用運送業（外航、内航、航空）</li>
                      <li>荷物の保管、梱包及び発送代行業務</li>
                      <li>通関業務及び通関手続事務の代行業務</li>
                      <li>労働者派遣事業及び有料職業紹介業</li>
                      <li>外国語の翻訳及び通訳業務</li>
                      <li>外国人留学生、外国人技能実習生への情報提供サービス、コンサルティング業務</li>
                      <li>ホテル、旅館の経営</li>
                    </ol>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* License Section */}
      <section className="w-full py-16 px-4 mb-20">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-[#2A2A2A] mb-10 text-center border-b border-gray-200 pb-4">各種許認可</h3>
          
          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm text-center">
            <h4 className="text-xl font-bold text-gold mb-6">{dict.company.info_license_label}</h4>
            <div className="relative w-full max-w-2xl mx-auto aspect-[1.4/1] rounded-md overflow-hidden shadow-md border border-gray-200 mb-8">
               <Image 
                src="/images/eiseikyoka.webp"
                alt="飲食店営業許可書"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain bg-[#f5f5f5]"
              />
            </div>
            <p className="text-gray-600 text-sm">
              埼玉県川口市指令保衛食 第2310647号<br/>
              （食品衛生法第55条第1項の規定に基づく許可）
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full py-20 px-4 bg-[#FAF9F6] border-t border-black/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-[#2A2A2A] mb-4">{dict.company.contact_title}</h3>
            <p className="text-gray-600">
              {dict.company.contact_desc}
            </p>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-xl border border-black/5 shadow-lg">
            {isSubmitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-[#FDFBF7] border border-gold/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-gold" />
                </div>
                <h5 className="text-xl font-bold text-[#2A2A2A] mb-2">{dict.company.contact_success_title}</h5>
                <p className="text-gray-600 text-sm mb-8">
                  {dict.company.contact_success_desc.split("\n").map((line: string, i: number) => <span key={i}>{line}<br /></span>)}
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2 bg-[#FAF9F6] border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50 transition-colors text-sm font-bold"
                >
                  {dict.company.contact_success_btn}
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleContactSubmit}>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{dict.company.contact_name} <span className="text-red-500">*</span></label>
                  <input type="text" required className="w-full bg-[#FAF9F6] border border-gray-200 rounded-md px-4 py-3 text-[#2A2A2A] focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" placeholder="山田 太郎" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{dict.company.contact_email} <span className="text-red-500">*</span></label>
                  <input type="email" required className="w-full bg-[#FAF9F6] border border-gray-200 rounded-md px-4 py-3 text-[#2A2A2A] focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" placeholder="example@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{dict.company.contact_phone}</label>
                  <input type="tel" className="w-full bg-[#FAF9F6] border border-gray-200 rounded-md px-4 py-3 text-[#2A2A2A] focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" placeholder="090-1234-5678" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{dict.company.contact_type} <span className="text-red-500">*</span></label>
                  <select required className="w-full bg-[#FAF9F6] border border-gray-200 rounded-md px-4 py-3 text-[#2A2A2A] focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all appearance-none cursor-pointer">
                    <option value="">{dict.company.contact_type_placeholder}</option>
                    <option value="service">{dict.company.contact_type_option1}</option>
                    <option value="partnership">{dict.company.contact_type_option2}</option>
                    <option value="other">{dict.company.contact_type_option3}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{dict.company.contact_message} <span className="text-red-500">*</span></label>
                  <textarea required rows={5} className="w-full bg-[#FAF9F6] border border-gray-200 rounded-md px-4 py-3 text-[#2A2A2A] focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all resize-none" placeholder="ご質問やご相談内容をご記入ください"></textarea>
                </div>
                <button type="submit" className="w-full mt-6 flex items-center justify-center gap-2 bg-[#2A2A2A] text-white font-bold py-4 rounded-md hover:bg-black transition-colors shadow-md">
                  <Send className="w-5 h-5" /> {dict.company.contact_submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
