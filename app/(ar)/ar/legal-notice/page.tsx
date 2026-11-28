import type { Metadata } from "next";
import { LegalPage } from "@/components/wevtex/LegalPage";
import { languageAlternates } from "@/lib/i18n-paths";
import { EMAIL, EMAIL_URL } from "@/lib/site-links";

export const metadata: Metadata = {
  title: "الإشعارات القانونية",
  description: "الناشر، الاستضافة، الملكية الفكرية وشروط استخدام موقع wevtex.com.",
  alternates: { canonical: "/ar/legal-notice", languages: languageAlternates("/mentions-legales") },
};

/* PLACEHOLDERS TO COMPLETE BEFORE LAUNCH — same identifiers as the French page:
   registered name and legal form, RC / ICE / IF numbers, address, director. */

export default function ArabicLegalNoticePage() {
  return (
    <LegalPage
      eyebrow="الإشعارات القانونية"
      title="من ينشر"
      accent="هذا الموقع."
      lede="المعلومات القانونية الخاصة بموقع wevtex.com: الناشر، الاستضافة، الملكية الفكرية وشروط الاستخدام."
      updated="5 سبتمبر 2026"
      sections={[
        {
          h: "ناشر الموقع",
          body: (
            <>
              <p>
                <b>Wevtex</b>، وكالة ويب وتطبيقات مقرّها الدار البيضاء.
                <br />
                الشكل القانوني واسم الشركة: [لإكمالها]
                <br />
                المقر الاجتماعي: [لإكمالها]، الدار البيضاء، المغرب
                <br />
                السجلّ التجاري (RC): [لإكمالها]
                <br />
                المعرّف الموحّد للمقاولة (ICE): [لإكمالها]
                <br />
                المعرّف الضريبي (IF): [لإكمالها]
              </p>
              <p>
                الهاتف: <a href="tel:+212783180806">‎+212 783 180 806‎</a>
                <br />
                البريد: <a href={EMAIL_URL}>{EMAIL}</a>
              </p>
              <p>مدير النشر: [لإكمالها]</p>
            </>
          ),
        },
        {
          h: "الاستضافة",
          body: (
            <p>
              الموقع مستضاف لدى <b>Vercel Inc.</b>، 440 N Barranca Ave #4133, Covina, CA 91723، الولايات المتحدة،{" "}
              <a href="https://vercel.com" target="_blank" rel="noopener nofollow">
                vercel.com
              </a>
              . واسم النطاق مسجّل لدى <b>Spaceship</b>.
            </p>
          ),
        },
        {
          h: "الملكية الفكرية",
          body: (
            <>
              <p>
                تملك Wevtex بنية الموقع ونصوصه وهويته البصرية ورسومه، ما لم يُذكر خلاف ذلك. ويتطلّب أي نسخ أو عرض، كلياً أو
                جزئياً، إذناً خطّياً مسبقاً.
              </p>
              <p>
                تبقى علامات العملاء وشعاراتهم المعروضة على هذا الموقع ملكاً لأصحابها، وتُعرَض بموافقتهم كمراجع.
              </p>
            </>
          ),
        },
        {
          h: "الأعمال المنجزة للعملاء",
          body: (
            <p>
              بعد تسليم المشروع، يصبح العميل مالكاً للموقع المنجز ونطاقه واستضافته. وتحتفظ Wevtex بحقّ ذكر المشروع وعرض
              مرئياته كمرجع، ما لم يطلب العميل غير ذلك.
            </p>
          ),
        },
        {
          h: "المسؤولية",
          body: (
            <>
              <p>
                المعلومات المنشورة على هذا الموقع إرشادية. والأسعار والآجال المعلنة تقديرية، ولا يُعتمَد إلا عرض سعر موقّع.
              </p>
              <p>لا تتحمّل Wevtex مسؤولية محتوى المواقع الخارجية التي يُوصَل إليها عبر روابط على هذا الموقع.</p>
            </>
          ),
        },
        {
          h: "البيانات الشخصية",
          body: (
            <p>
              تُوضَّح معالجة البيانات المجموعة عبر هذا الموقع في <a href="/ar/privacy-policy">سياسة الخصوصية</a>.
            </p>
          ),
        },
        {
          h: "القانون المطبّق",
          body: (
            <p>
              يخضع هذا الموقع للقانون المغربي. وفي حال نشوب نزاع وتعذّر التسوية الودّية، تختصّ محاكم الدار البيضاء.
            </p>
          ),
        },
        {
          h: "اللغة",
          body: (
            <p>
              هذه النسخة العربية مقدّمة للتيسير. وفي حال وجود اختلاف، تسود <a href="/mentions-legales">النسخة الفرنسية</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
