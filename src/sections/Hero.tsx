
import { useEffect, useRef } from "react";
import { ButtonLink, Container, DividerLabel, ImageFrame } from "./_ui";
import heroImg from "../assets/hero.jpg";

// Link do Messengera Twojej strony na Facebooku.
// Jeżeli Twoja strona ma inny identyfikator, zmień adres.
const MESSENGER_URL = "https://m.me/bartosznowickipilates";

function BooksyBookingButton() {
    const widgetRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = widgetRef.current;
        if (!container) return;

        const script = document.createElement("script");
        script.type = "text/javascript";
        script.src =
            "https://booksy.com/widget/code.js?id=360607&country=pl&lang=pl";
        script.async = true;

        container.appendChild(script);

        return () => {
            container.replaceChildren();
        };
    }, []);

    return (
        <>
            <style>{`
        .hero-booksy-widget {
          width: 170px;
          min-width: 170px;
          min-height: 66px;
          flex-shrink: 0;
        }

        .hero-booksy-widget .booksy-widget-button {
          position: relative !important;
          display: block !important;
          width: 170px !important;
          height: 48px !important;
          margin: 0 !important;
          padding: 0 !important;
          background: #a83c50 !important;
          background-image: none !important;
          border: 1px solid rgba(255, 255, 255, 0.15) !important;
          border-radius: 12px !important;
          cursor: pointer !important;
          transition: background-color 0.2s ease !important;
        }

        .hero-booksy-widget .booksy-widget-button:hover {
          background: #c05268 !important;
          background-image: none !important;
        }

        .hero-booksy-widget .booksy-widget-button::after {
          content: "Rezerwuj online";
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.2;
          pointer-events: none;
        }

        .hero-booksy-widget .booksy-widget-button:focus-visible {
          outline: 2px solid #72cfa3 !important;
          outline-offset: 3px;
        }

        .hero-actions > a,
        .hero-actions > .hero-first-session > a {
          box-sizing: border-box;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 48px;
          min-height: 48px;
          text-align: center;
          white-space: nowrap;
        }

        .hero-messenger-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          height: 48px;
          min-height: 48px;
          padding: 0 18px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: #a83c50;
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.2;
          white-space: nowrap;
          text-decoration: none;
          transition: background-color 0.2s ease;
        }

        .hero-messenger-button:hover {
          background: #c05268;
        }

        .hero-messenger-button:focus-visible {
          outline: 2px solid #72cfa3;
          outline-offset: 3px;
        }

        @media (max-width: 480px) {
          .hero-actions {
            row-gap: 14px !important;
          }
        }
      `}</style>

            <div
                ref={widgetRef}
                className="hero-booksy-widget"
                aria-label="Rezerwacja sesji przez Booksy"
                style={{
                    position: "relative",
                    display: "inline-flex",
                    alignItems: "flex-start",
                    width: 170,
                    minWidth: 170,
                    minHeight: 66,
                    flexShrink: 0,
                }}
            />
        </>
    );
}

export default function Hero() {
    const items = [
        "Pilates 1:1",
        "Reformer i mata",
        "Contemporary Pilates",
        "Biomechanika i trening funkcjonalny",
    ];

    return (
        <section
            style={{
                position: "relative",
                overflow: "hidden",
                padding: "clamp(72px, 10vw, 124px) 0 clamp(64px, 8vw, 100px)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                background: `
          radial-gradient(
            circle at 8% 15%,
            rgba(168, 60, 80, 0.2),
            transparent 34%
          ),
          radial-gradient(
            circle at 88% 22%,
            rgba(72, 163, 120, 0.13),
            transparent 31%
          ),
          linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.025),
            rgba(255, 255, 255, 0)
          )
        `,
            }}
        >
            <Container>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
                        gap: "clamp(42px, 7vw, 80px)",
                        alignItems: "center",
                    }}
                >
                    <div>
                        <DividerLabel text="Pilates 1:1 • Reformer • Warszawa • Saska Kępa" />

                        <h1
                            style={{
                                maxWidth: 760,
                                margin: "14px 0 20px",
                                color: "#f7f2f3",
                                fontSize: "clamp(44px, 6vw, 68px)",
                                lineHeight: 1.06,
                                letterSpacing: "-0.045em",
                            }}
                        >
                            Pilates 1:1 na reformerze
                            <br />
                            oparty na współczesnej wiedzy o ruchu.
                        </h1>

                        <p
                            style={{
                                maxWidth: 700,
                                margin: 0,
                                color: "rgba(247, 242, 243, 0.76)",
                                fontSize: "clamp(17px, 2vw, 19px)",
                                lineHeight: 1.78,
                            }}
                        >
                            Zapraszam na indywidualne sesje Pilates 1:1
                            w kameralnym studiu przy ul. Angorskiej 3
                            na Saskiej Kępie.
                            Łączę współczesny Pilates z biomechaniką,
                            treningiem funkcjonalnym oraz aktualną wiedzą
                            o ludzkim ciele, aby każda sesja była
                            dopasowana do Twoich potrzeb i celów.
                        </p>

                        <div
                            className="hero-actions"
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                alignItems: "flex-start",
                                columnGap: 20,
                                rowGap: 14,
                                marginTop: 28,
                            }}
                        >
                            <a
                                href={MESSENGER_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-messenger-button"
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M12 3C7.03 3 3 6.73 3 11.33c0 2.62 1.3 4.96 3.34 6.48V21l3.05-1.68c.83.23 1.7.35 2.61.35 4.97 0 9-3.73 9-8.34C21 6.73 16.97 3 12 3Z" />
                                    <path d="m6.8 13.5 4.1-4.4 2.4 2.2 3.9-2.2-4.1 4.4-2.4-2.2-3.9 2.2Z" />
                                </svg>
                                Umów przez Messenger
                            </a>

                            <BooksyBookingButton />

                            <div className="hero-first-session">
                                <ButtonLink href="#first-session" variant="accent">
                                    Jak wygląda pierwsza sesja?
                                </ButtonLink>
                            </div>
                        </div>

                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 10,
                                marginTop: 28,
                            }}
                        >
                            {items.map((item) => (
                                <span
                                    key={item}
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 8,
                                        padding: "9px 12px",
                                        border: "1px solid rgba(255, 255, 255, 0.1)",
                                        borderRadius: 999,
                                        background: "rgba(255, 255, 255, 0.04)",
                                        color: "rgba(247, 242, 243, 0.8)",
                                        fontSize: 14,
                                        lineHeight: 1.2,
                                    }}
                                >
                  <span
                      aria-hidden="true"
                      style={{
                          color: "#72cfa3",
                          fontSize: 14,
                          fontWeight: 800,
                      }}
                  >
                    ✓
                  </span>

                  <span style={{ fontStyle: "italic" }}>{item}</span>
                </span>
                            ))}
                        </div>

                        <div
                            style={{
                                maxWidth: 700,
                                marginTop: 26,
                                paddingTop: 22,
                                borderTop: "1px solid rgba(255, 255, 255, 0.09)",
                                color: "rgba(247, 242, 243, 0.62)",
                                fontSize: 16,
                                lineHeight: 1.7,
                            }}
                        >
                            Dla osób początkujących, aktywnych oraz wszystkich,
                            którzy chcą rozwijać siłę, sprawność i jakość ruchu
                            w spokojnej atmosferze.
                        </div>
                    </div>

                    <div style={{ position: "relative" }}>
                        <div
                            aria-hidden="true"
                            style={{
                                position: "absolute",
                                inset: "10% -6% -8% 8%",
                                borderRadius: 36,
                                background: `
                  radial-gradient(
                    circle at 70% 20%,
                    rgba(114, 207, 163, 0.2),
                    transparent 46%
                  ),
                  rgba(168, 60, 80, 0.12)
                `,
                                filter: "blur(34px)",
                            }}
                        />

                        <div
                            style={{
                                position: "relative",
                                transform: "rotate(0.4deg)",
                            }}
                        >
                            <ImageFrame
                                src={heroImg}
                                alt="Indywidualna sesja Pilates 1:1 na reformerze"
                            />
                        </div>

                        <div
                            style={{
                                position: "relative",
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 10,
                                marginTop: 14,
                            }}
                        >
                            <DividerLabel text="Pilates 1:1" />
                            <DividerLabel text="Reformer" />
                            <DividerLabel text="Saska Kępa" />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
