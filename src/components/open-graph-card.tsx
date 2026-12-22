import { siteConfig } from "@/config/site";

type OpenGraphCardProps = {
  lang: "en" | "hi";
  section: "marketing" | "journal";
};

const copy = {
  en: {
    marketing: {
      edition: "Bilingual editorial starter",
      title: "A calmer home for your next publication.",
      description:
        "Independent English and Hindi publishing, with a focused editorial studio.",
      note: "A good place to begin",
    },
    journal: {
      edition: "English journal",
      title: "Ideas, stories, and practical notes worth keeping.",
      description:
        "A thoughtful reading space with independent English and Hindi editions.",
      note: "For the curious reader",
    },
  },
  hi: {
    marketing: {
      edition: "द्विभाषी संपादकीय स्टार्टर",
      title: "आपके अगले प्रकाशन के लिए एक बेहतर शुरुआत।",
      description:
        "केंद्रित संपादकीय स्टूडियो के साथ स्वतंत्र अंग्रेज़ी और हिंदी प्रकाशन।",
      note: "शुरुआत के लिए",
    },
    journal: {
      edition: "हिंदी जर्नल",
      title: "विचार, कहानियां और सहेजने योग्य व्यावहारिक नोट्स।",
      description:
        "अंग्रेज़ी और हिंदी के स्वतंत्र संस्करणों के साथ एक विचारशील पाठक अनुभव।",
      note: "जिज्ञासु पाठकों के लिए",
    },
  },
} as const;

export function OpenGraphCard({ lang, section }: OpenGraphCardProps) {
  const content = copy[lang][section];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px",
        backgroundColor: "#f2f0e9",
        color: "#202a2d",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: "40px 48px 34px",
          border: "1px solid #d9d6cd",
          borderRadius: "26px",
          backgroundColor: "#fbfaf6",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                backgroundColor: "#203a3f",
                color: "#f8f7f2",
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "-0.04em",
              }}
            >
              FN
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                }}
              >
                {siteConfig.name}
              </span>
              <span
                style={{
                  color: "#6d7775",
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                {lang === "hi" ? "द्विभाषी प्रकाशन" : "A publication starter"}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              padding: "10px 15px",
              border: "1px solid #d9d6cd",
              borderRadius: "999px",
              color: "#435653",
              backgroundColor: "#f5f3ed",
              fontSize: "12px",
              letterSpacing: "0.05em",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "999px",
                backgroundColor: "#4b8583",
              }}
            />
            {content.edition}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "42px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              flex: 1,
              maxWidth: "720px",
            }}
          >
            <div
              style={{
                color: "#4b8583",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              {content.note}
            </div>
            <div
              style={{
                fontSize: lang === "hi" ? "48px" : "54px",
                fontWeight: 600,
                lineHeight: 1.12,
                letterSpacing: "-0.035em",
              }}
            >
              {content.title}
            </div>
            <div
              style={{
                color: "#687573",
                fontSize: "21px",
                lineHeight: 1.4,
                maxWidth: "680px",
              }}
            >
              {content.description}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "212px",
              height: "220px",
              padding: "20px",
              border: "1px solid #d9d6cd",
              borderRadius: "18px",
              backgroundColor: "#f1efe8",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span
                style={{
                  color: "#4b8583",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                }}
              >
                FN / 01
              </span>
              <span style={{ color: "#9a9e96", fontSize: "13px" }}>✳</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              <span style={{ width: "80%", height: "7px", borderRadius: "9px", backgroundColor: "#b8c7c2" }} />
              <span style={{ width: "100%", height: "7px", borderRadius: "9px", backgroundColor: "#d5d9d2" }} />
              <span style={{ width: "66%", height: "7px", borderRadius: "9px", backgroundColor: "#d5d9d2" }} />
              <span style={{ width: "88%", height: "7px", borderRadius: "9px", backgroundColor: "#d5d9d2" }} />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "1px solid #d9d6cd",
                paddingTop: "12px",
                color: "#77817d",
                fontSize: "10px",
                letterSpacing: "0.12em",
              }}
            >
              <span>EN / HI</span>
              <span>{lang === "hi" ? "पढ़ें · लिखें" : "READ · WRITE"}</span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #dedbd2",
            paddingTop: "17px",
            color: "#77817d",
            fontSize: "12px",
            letterSpacing: "0.06em",
          }}
        >
          <span>
            {lang === "hi" ? "" : "Built by "}
            {siteConfig.author}
            {lang === "hi" ? " द्वारा" : ""}
          </span>
          <span>Tiptap · Next.js · Independent editions</span>
        </div>
      </div>
    </div>
  );
}
