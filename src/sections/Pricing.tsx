
import { H2, Lead, Section } from "./_ui";

export default function Pricing() {
    return (
        <Section tone="light">
            <H2>Cennik</H2>

            <Lead>
                Pilates 1:1 na reformerze i macie — indywidualna sesja dopasowana
                do Twoich celów, możliwości i aktualnych potrzeb.
            </Lead>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
                    gap: 22,
                    marginTop: 38,
                    alignItems: "stretch",
                }}
            >
                {/* POJEDYNCZA SESJA */}
                <div
                    style={{
                        height: "100%",
                        boxSizing: "border-box",
                        padding: "clamp(26px, 5vw, 40px)",
                        border: "1px solid rgba(255, 255, 255, 0.11)",
                        borderRadius: 24,
                        background: "rgba(255, 255, 255, 0.045)",
                        boxShadow: "0 22px 60px rgba(0, 0, 0, 0.2)",
                    }}
                >
                    <h3
                        style={{
                            margin: "0 0 24px",
                            color: "#ffffff",
                            fontSize: 24,
                            fontWeight: 600,
                        }}
                    >
                        Pojedyncza sesja
                    </h3>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 12,
                        }}
                    >
                        <strong
                            style={{
                                color: "#72cfa3",
                                fontSize: "clamp(42px, 6vw, 58px)",
                                lineHeight: 1,
                                letterSpacing: "-0.04em",
                            }}
                        >
                            195 zł
                        </strong>

                        <span
                            style={{
                                color: "#ffffff",
                                fontSize: 18,
                                fontWeight: 600,
                            }}
                        >
              / 60 min
            </span>
                    </div>

                    <div
                        style={{
                            width: 48,
                            height: 3,
                            margin: "26px 0",
                            borderRadius: 999,
                            background: "#72cfa3",
                        }}
                    />

                    <p
                        style={{
                            margin: 0,
                            color: "rgba(247, 242, 243, 0.76)",
                            fontSize: 17,
                            lineHeight: 1.8,
                        }}
                    >
                        Indywidualnie programowany trening Pilates, oparty na pracy
                        na reformerze i macie oraz uwzględniający biomechanikę,
                        współczesną wiedzę o ruchu i elementy treningu funkcjonalnego.
                    </p>

                    <p
                        style={{
                            margin: "22px 0 0",
                            paddingTop: 18,
                            borderTop: "1px solid rgba(255, 255, 255, 0.11)",
                            color: "rgba(247, 242, 243, 0.72)",
                            fontSize: 15,
                            lineHeight: 1.6,
                        }}
                    >
                        Pełna elastyczność — rezerwujesz pojedyncze sesje
                        w dogodnych dla siebie terminach.
                    </p>
                </div>

                {/* KARNET NA 4 SESJE */}
                <div
                    style={{
                        position: "relative",
                        overflow: "hidden",
                        height: "100%",
                        boxSizing: "border-box",
                        padding: "clamp(26px, 5vw, 40px)",
                        border: "1px solid rgba(114, 207, 163, 0.32)",
                        borderRadius: 24,
                        background: `
              radial-gradient(
                circle at 100% 0%,
                rgba(114, 207, 163, 0.2),
                transparent 42%
              ),
              linear-gradient(
                135deg,
                rgba(72, 163, 120, 0.15),
                rgba(255, 255, 255, 0.05)
              )
            `,
                        boxShadow: "0 24px 65px rgba(0, 0, 0, 0.23)",
                    }}
                >
                    <h3
                        style={{
                            margin: "0 0 24px",
                            color: "#ffffff",
                            fontSize: 24,
                            fontWeight: 600,
                        }}
                    >
                        Karnet — 4 sesje
                    </h3>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 12,
                        }}
                    >
                        <strong
                            style={{
                                color: "#72cfa3",
                                fontSize: "clamp(42px, 6vw, 58px)",
                                lineHeight: 1,
                                letterSpacing: "-0.04em",
                            }}
                        >
                            170 zł
                        </strong>

                        <span
                            style={{
                                color: "#ffffff",
                                fontSize: 18,
                                fontWeight: 600,
                            }}
                        >
              / 60 min
            </span>
                    </div>

                    <div
                        style={{
                            marginTop: 14,
                            color: "#ffffff",
                            fontSize: 18,
                            fontWeight: 600,
                        }}
                    >
                        680 zł za 4 sesje
                    </div>

                    <div
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            marginTop: 14,
                            padding: "7px 12px",
                            border: "1px solid rgba(114, 207, 163, 0.4)",
                            borderRadius: 999,
                            background: "rgba(72, 163, 120, 0.13)",
                            color: "#72cfa3",
                            fontSize: 13,
                            fontWeight: 700,
                            letterSpacing: "0.03em",
                        }}
                    >
                        OSZCZĘDZASZ 100 ZŁ
                    </div>

                    <div
                        style={{
                            width: 48,
                            height: 3,
                            margin: "26px 0",
                            borderRadius: 999,
                            background: "#72cfa3",
                        }}
                    />

                    <p
                        style={{
                            margin: 0,
                            color: "rgba(247, 242, 243, 0.85)",
                            fontSize: 17,
                            lineHeight: 1.8,
                        }}
                    >
                        Dla osób, które chcą ćwiczyć regularnie, systematycznie
                        rozwijać siłę, mobilność i kontrolę ruchu oraz korzystać
                        z niższej ceny każdej sesji.
                    </p>

                    <p
                        style={{
                            margin: "22px 0 0",
                            paddingTop: 18,
                            borderTop: "1px solid rgba(255, 255, 255, 0.11)",
                            color: "rgba(247, 242, 243, 0.72)",
                            fontSize: 15,
                            lineHeight: 1.6,
                        }}
                    >
                        Karnet obejmuje{" "}
                        <strong style={{ color: "#ffffff" }}>
                            4 indywidualne sesje po 60 minut
                        </strong>{" "}
                        i jest ważny przez{" "}
                        <strong style={{ color: "#ffffff" }}>
                            5 tygodni od daty zakupu.
                        </strong>
                    </p>
                </div>
            </div>
        </Section>
    );
}
