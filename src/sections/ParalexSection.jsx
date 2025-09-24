import { useEffect, useState, useCallback, useMemo } from "react";
import "./ParalexSection.css";
import blueshadow from "../assets/images/blueshadow.png";
import redshadow from "../assets/images/redshadow.png";
import globe from "../assets/images/globe.png";
import star from "../assets/images/star.png";
import rocket from "../assets/images/rocket.png";
import moon from "../assets/images/moon.png";
import earth from "../assets/images/earth.png";
import solana from "../assets/images/solana.png";
import arweave from "../assets/images/arweave.png";
import telegram from "../assets/images/telegram.png";
import bittensor from "../assets/images/bittensor.png";
import reddot from "../assets/images/reddot.png";
import tesla from "../assets/images/tesla.png";

import { leaderboardData } from "../helpers/data";

const ParalexSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [currentState, setCurrentState] = useState(1);
  const [prevState, setPrevState] = useState(1);

  const [starAnimated, setStarAnimated] = useState(false);
  const [rocketAnimated, setRocketAnimated] = useState(false);
  const [logosAnimated, setLogosAnimated] = useState(false);
  const [moonAnimated, setMoonAnimated] = useState(false);
  const [earthAnimated, setEarthAnimated] = useState(false);

  const [leaderboardPage, setLeaderboardPage] = useState(1);
  const [showAll, setShowAll] = useState(false);

  const SCROLL_THRESHOLDS = useMemo(
    () => ({
      STATE_1: window.innerHeight * 0.8,
      STATE_2: window.innerHeight * 1.4,
      STATE_3: window.innerHeight * 2.0,
      STATE_4: window.innerHeight * 2.6,
      STATE_5: window.innerHeight * 3.2,
      STATE_6: window.innerHeight * 3.8,
    }),
    []
  );

  const FADE_POINTS = useMemo(
    () => ({
      FADE_START: window.innerHeight * 0.15,
      FADE_END: window.innerHeight * 0.4,
      BOX_FADE_START: window.innerHeight * 0.2,
      BOX_FADE_END: window.innerHeight * 0.5,
    }),
    []
  );

  const LOGO_NAMES = ["Solana", "Arweave", "Telegram", "Bittensor", "Reddot"];
  const LOGO_IMAGES = [solana, arweave, telegram, bittensor, reddot];

  useEffect(() => {
    if (currentState !== prevState) {
      if (currentState === 3 && prevState !== 3) {
        setTimeout(() => setLogosAnimated(true), 500);
      }

      if (currentState === 4 && prevState !== 4) {
        setStarAnimated(true);
        setTimeout(() => setStarAnimated(false), 1000);
      }

      if (currentState === 5 && prevState !== 5) {
        setRocketAnimated(true);
        setTimeout(() => setRocketAnimated(false), 4000);
      }

      if (currentState === 6 && prevState !== 6) {
        setTimeout(() => setMoonAnimated(true), 300);
        setTimeout(() => setEarthAnimated(true), 600);
      }

      setPrevState(currentState);
    }
  }, [currentState, prevState]);

  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY;
    setScrollY(scrollPosition);

    if (scrollPosition < SCROLL_THRESHOLDS.STATE_1) {
      setCurrentState(1);
    } else if (scrollPosition < SCROLL_THRESHOLDS.STATE_2) {
      setCurrentState(2);
    } else if (scrollPosition < SCROLL_THRESHOLDS.STATE_3) {
      setCurrentState(3);
    } else if (scrollPosition < SCROLL_THRESHOLDS.STATE_4) {
      setCurrentState(4);
    } else if (scrollPosition < SCROLL_THRESHOLDS.STATE_5) {
      setCurrentState(5);
    } else if (scrollPosition < SCROLL_THRESHOLDS.STATE_6) {
      setCurrentState(6);
    } else {
      setCurrentState(7);
    }
  }, [SCROLL_THRESHOLDS]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const getMoonStyle = useCallback(() => {
    if (currentState === 6 && moonAnimated) {
      return {
        opacity: 1,
        transform: "translateX(100px) rotate(360deg)",
        transition: "all 2.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      };
    }
    return {
      opacity: 1,
      transform: "translateX(-900px) rotate(0deg)",
      transition: "none",
    };
  }, [currentState, moonAnimated]);

  const getEarthStyle = useCallback(() => {
    if (currentState === 6 && earthAnimated) {
      return {
        opacity: 1,
        transform: "translateY(0px)",
        transition: "all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      };
    }
    return {
      opacity: 0.7,
      transform: "translateY(100px)",
      transition: "none",
    };
  }, [currentState, earthAnimated]);

  const getState7EarthStyle = useCallback(() => {
    if (currentState === 7) {
      const state7StartScroll = window.innerHeight * 3.8;
      const scrollWithinState7 = Math.max(0, scrollY - state7StartScroll);
      const parallaxOffset = scrollWithinState7 * 0.3;

      return {
        opacity: 1,
        transform: `translateY(${20 + parallaxOffset}px)`,
        transition: "none",
      };
    }
    return {
      opacity: 1,
      transform: "translateY(-50px)",
      transition: "all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    };
  }, [currentState, scrollY]);

  const getState6TextStyle = useCallback(() => {
    if (currentState === 6 && earthAnimated) {
      return {
        opacity: 1,
        transform: "translateY(0px)",
        transition: "all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      };
    }
    return {
      opacity: 0,
      transform: "translateY(50px)",
      transition: "none",
    };
  }, [currentState, earthAnimated]);

  const getState7TextStyle = useCallback(() => {
    if (currentState === 7) {
      return {
        opacity: 1,
        transform: "translateY(0px)",
        transition: "all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      };
    }
    return {
      opacity: 0,
      transform: "translateY(50px)",
      transition: "none",
    };
  }, [currentState]);

  const getLogosContainerStyle = useCallback(() => {
    if (currentState === 3 && logosAnimated) {
      return {
        transform: "translateX(0px)",
        transition: "all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      };
    }
    return {
      transform: "translateX(100%)",
      transition: "none",
    };
  }, [currentState, logosAnimated]);

  const getRocketStyle = useCallback(() => {
    const baseStyle = {
      position: "absolute",
      left: "250px",
      top: "900px",
      zIndex: 15,
    };

    if (currentState === 5 && rocketAnimated) {
      return {
        ...baseStyle,
        opacity: 1,
        transform: "translateY(-250vh)",
        transition: "all 5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      };
    }
    return {
      ...baseStyle,
      opacity: 0,
      transform: "translateY(0) rotate(0deg)",
      transition: "none",
    };
  }, [currentState, rocketAnimated]);

  const getStarStyle = useCallback(() => {
    if (currentState === 4 && starAnimated) {
      return {
        opacity: 1,
        transform: "translate(100vw, 100vh)",
        transition: "all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      };
    }
    return {
      opacity: 0,
      transform: "translate(-10vw, -10vh)",
      transition: "none",
    };
  }, [currentState, starAnimated]);

  const getContainerStyle = useCallback(() => {
    if (scrollY < FADE_POINTS.FADE_START) {
      return {
        transform: "translateY(0px)",
        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      };
    } else if (scrollY > FADE_POINTS.FADE_END) {
      return {
        transform: "translateY(-15px)",
        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      };
    } else {
      const progress =
        (scrollY - FADE_POINTS.FADE_START) /
        (FADE_POINTS.FADE_END - FADE_POINTS.FADE_START);
      const moveUp = progress * 15;
      return {
        transform: `translateY(-${moveUp}px)`,
        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      };
    }
  }, [scrollY, FADE_POINTS]);

  const getHeadingStyle = useCallback(() => {
    if (scrollY < FADE_POINTS.FADE_START) {
      return {
        background:
          "linear-gradient(106.2deg, #963488 -12.33%, #fc6f32 50.28%, #ff4a59 114.17%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      };
    } else if (scrollY > FADE_POINTS.FADE_END) {
      return {
        background: "none",
        WebkitTextFillColor: "white",
        color: "white",
        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      };
    } else {
      const progress =
        (scrollY - FADE_POINTS.FADE_START) /
        (FADE_POINTS.FADE_END - FADE_POINTS.FADE_START);
      return {
        background: "none",
        WebkitTextFillColor: `rgba(255, 255, 255, ${progress})`,
        color: `rgba(255, 255, 255, ${progress})`,
        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      };
    }
  }, [scrollY, FADE_POINTS]);

  const getShadowStyles = useCallback(() => {
    const redShadowY = scrollY * 0.2;
    const blueShadowY = scrollY * 0.3;
    const redShadowX = Math.sin(scrollY * 0.001) * 20;
    const blueShadowX = Math.sin(scrollY * 0.0015) * 30;

    return {
      red: {
        transform: `translate(${redShadowX}px, -${redShadowY}px)`,
        opacity: currentState === 6 || currentState === 7 ? 0 : 1,
        zIndex: currentState === 4 ? 1 : -2,
      },
      blue: {
        transform: `translate(${90 + blueShadowX}px, -${blueShadowY}px)`,
        opacity: currentState === 7 ? 0.3 : 1,
        zIndex: currentState === 3 ? 5 : -2,
      },
    };
  }, [scrollY, currentState]);

  const getGlobeStyle = useCallback(() => {
    const textTurningWhite = scrollY >= FADE_POINTS.FADE_START;
    let transform = "translateY(-50%)";
    let opacity = 1;

    switch (currentState) {
      case 1:
        if (textTurningWhite) {
          transform = "translateY(-45%) translateX(-10%)";
          opacity = 0.7;
        } else {
          transform = "translateY(-30%) translateX(-10%)";
          opacity = 0.7;
        }
        break;
      case 2:
        transform = "translateY(-45%) translateX(-30%)";
        opacity = 1;
        break;
      case 3:
        transform = "translateY(-40%) translateX(-20%)";
        opacity = 0.6;
        break;
      case 4:
        transform = "translateY(-120%) translateX(-10%) scale(0.9)";
        opacity = 0.7;
        break;
      case 5:
        transform = "translateY(-270%) translateX(70%) ";
        opacity = 1;
        break;
      case 6:
        transform = "translateY(-15%) translateX(-50%) scale(0.5)";
        opacity = 0;
        break;
      case 7:
        transform = "translateY(-500%) translateX(-80%) scale(0.2)";
        opacity = 0;
        break;
      default:
        transform = "translateY(-30%) translateX(0%)";
        opacity = 1;
    }

    return { transform, opacity };
  }, [currentState, scrollY, FADE_POINTS.FADE_START]);

  const getBoxesOpacity = useCallback(() => {
    if (scrollY < FADE_POINTS.BOX_FADE_START) return 0;
    if (scrollY > FADE_POINTS.BOX_FADE_END) return 1;
    return (
      (scrollY - FADE_POINTS.BOX_FADE_START) /
      (FADE_POINTS.BOX_FADE_END - FADE_POINTS.BOX_FADE_START)
    );
  }, [scrollY, FADE_POINTS]);

  const getBoxesTransform = useCallback(() => {
    if (scrollY < FADE_POINTS.BOX_FADE_START) return "translateY(50px)";
    if (scrollY > FADE_POINTS.BOX_FADE_END) return "translateY(0px)";

    const progress =
      (scrollY - FADE_POINTS.BOX_FADE_START) /
      (FADE_POINTS.BOX_FADE_END - FADE_POINTS.BOX_FADE_START);
    return `translateY(${50 - 50 * progress}px)`;
  }, [scrollY, FADE_POINTS]);

  const getCurrentPageData = useCallback(() => {
    if (showAll) {
      return leaderboardData;
    }
    const startIndex = (leaderboardPage - 1) * 8;
    return leaderboardData.slice(startIndex, startIndex + 8);
  }, [showAll, leaderboardPage]);

  const handlePageUp = useCallback(() => {
    setLeaderboardPage((prev) => prev - 1);
  }, []);

  const handlePageDown = useCallback(() => {
    setLeaderboardPage((prev) => prev + 1);
  }, []);

  const shadowStyles = getShadowStyles();
  const currentPageData = getCurrentPageData();

  return (
    <div className="hero-section-scroll">
      <div className={`hero-section-container state-${currentState}`}>
        <div
          className={`hero-state hero-state-1 ${
            currentState === 1 || currentState === 2 ? "active" : ""
          }`}
        >
          <div className="two-buttons">
            <div className="text-btn-primary-sm">How It Works</div>
            <button className="btn-alternative btn-alternative-sm">
              <span className="btn-inner">Buy Salt AI</span>
            </button>
          </div>

          <div
            className="hero-section-inner-container"
            style={getContainerStyle()}
          >
            <div className="hero-text-heading" style={getHeadingStyle()}>
              A new economic primitive for funding decentralized AI
            </div>
            <div className="hero-text-description">
              We track, rank and pay for the best open source decentralized LLMs
              to compete against OpenAI
            </div>
            <div className="two-buttons-left">
              <button className="btn-alternative btn-alternative-md">
                <span className="btn-inner">Buy Salt AI</span>
              </button>
              <div className="text-btn-primary-md">Try now</div>
            </div>
          </div>

          <div
            className="three-boxes-container scroll-boxes"
            style={{
              opacity: getBoxesOpacity(),
              transform: getBoxesTransform(),
            }}
          >
            <div className="box box-1">
              <div className="box-content">
                <div className="box-number">1,873</div>
                <div className="box-label">Active Models</div>
              </div>
            </div>
            <div className="box box-2">
              <div className="box-content">
                <div className="box-number">$326,734</div>
                <div className="box-label">Total Rewards</div>
              </div>
            </div>
            <div className="box box-3">
              <div className="box-content">
                <div className="box-number">9,957</div>
                <div className="box-label">Contributors</div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`hero-state hero-state-3 ${
            currentState === 3 ? "active" : ""
          }`}
        >
          <div className="integration-content">
            <div className="integration-title">
              Progress Integration via Arkana Ecosystem
            </div>
            <div className="integration-logos-wrapper">
              <div
                className="integration-logos"
                style={getLogosContainerStyle()}
              >
                {LOGO_IMAGES.map((logo, index) => (
                  <div key={index} className="logo-container">
                    <img
                      src={logo}
                      alt={LOGO_NAMES[index]}
                      className="integration-logo"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className={`hero-state hero-state-4 ${
            currentState === 4 ? "active" : ""
          }`}
        >
          <div className="dashboard-prep">
            <div className="prep-title">
              Crowdsourcing our collective intelligence to build the best AI
            </div>
            <div className="prep-subtitle">
              Open source AI has been lagging behind the likes of Google and
              OpenAI by billions of dollars. Salt aims to solve that by
              rewarding open source developers who contribute to the
              democratization of AI. We run competitions between AI models to
              find and reward the best AI models. As a result, our users will be
              able to access the latest cutting edge AI models.
            </div>
            <button
              style={{ marginTop: "20px" }}
              className="btn-alternative btn-alternative-md"
            >
              <span className="btn-inner">Use The Cutting Edge AI</span>
            </button>
          </div>
        </div>

        <div
          className={`hero-state hero-state-5 ${
            currentState === 5 ? "active" : ""
          }`}
        >
          <div className="dashboard-container">
            <img
              src={rocket}
              alt="rocket"
              className="rocket-animation"
              style={getRocketStyle()}
            />

            <div className="dashboard-header">
              <div className="dashboard-header-left">
                <h2 className="dashboard-title">LLM Leaderboard</h2>
                <button className="btn-alternative btn-alternative-sm">
                  <span className="btn-inner">Submit your model</span>
                </button>
              </div>
              <p className="dashboard-description">
                We evaluate LLMs on key benchmarks using the Eleuther AI, a
                framework to test LLMs on a large number of different evaluation
                tasks. The higher the score, the better the LLM.
              </p>
            </div>

            <div className="leaderboard-table">
              <div className="table-header">
                <div className="rank-col">#</div>
                <div className="model-col">Model Name</div>
                <div className="score-col">Average</div>
                <div className="score-col">ARC</div>
                <div className="score-col">HellaSwag</div>
                <div className="score-col">MMLU</div>
                <div className="score-col">TruthfulQA</div>
                <div className="score-col">Winogrande</div>
                <div className="score-col">GSM8k</div>
                <div className="earnings-col">Earnings</div>
              </div>

              {currentPageData.map((item, i) => (
                <div key={i} className="table-row">
                  <div className="rank-col">
                    <span className={`trend-indicator ${item.trend}`}>
                      {item.trend === "up" ? "↑" : "↓"}
                    </span>
                    {item.rank}
                  </div>
                  <div className="model-col">{item.name}</div>
                  {item.scores.map((score, idx) => (
                    <div key={idx} className="score-col">
                      {score}
                    </div>
                  ))}
                  <div className="earnings-col">{item.earnings}</div>
                </div>
              ))}
            </div>

            <div className="dashboard-controls">
              <button className="view-full-leaderboard-btn" onClick={() => {}}>
                View full leaderboard
              </button>
              <div>
                {leaderboardPage > 1 && (
                  <button className="page-btn" onClick={handlePageUp}>
                    ↑
                  </button>
                )}
                {leaderboardPage < 2 && (
                  <button className="page-btn" onClick={handlePageDown}>
                    ↓
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{ backgroundColor: "rgb(15, 18, 25)" }}
          className={`hero-state hero-state-6 ${
            currentState === 6 ? "active" : ""
          }`}
        >
          <div className="final-section">
            <div className="final-content" style={getState6TextStyle()}>
              <h2 className="final-title">Join our community</h2>
              <p className="final-description">
                Join us on our mission to to the moon & revolutionize open
                source AI development so that we can build a permissionless,
                democratized, and decentralized AI. Let the fate of AI be in our
                hands and not that of big tech companies.
              </p>
              <div className="community-links">
                <div className="social-link">
                  <span className="social-icon">
                    <img width={20} height={20} src={telegram} alt="Telegram" />
                  </span>
                </div>
                <div className="social-link">
                  <span className="social-icon">
                    <img width={20} height={20} src={tesla} alt="Tesla" />
                  </span>
                </div>
              </div>
            </div>

            <div className="final-images">
              <img
                src={moon}
                alt="Moon"
                className="moon-image"
                style={getMoonStyle()}
              />
            </div>
          </div>

          <div className="earth-section">
            <img
              src={earth}
              alt="Earth"
              className="earth-image"
              style={getEarthStyle()}
            />
          </div>
        </div>

        <div
          className={`hero-state hero-state-7 ${
            currentState === 7 ? "active" : ""
          }`}
        >
          <div className="community-section">
            <div className="earth-parallax-container">
              <img
                src={earth}
                alt="Earth Parallax"
                className="earth-parallax-image"
                style={getState7EarthStyle()}
              />
            </div>

            <div className="community-content" style={getState7TextStyle()}>
              <p className="community-description">
                Join our community and harvest $SALT
              </p>
              <div className="community-mg">
                <div className="harvest-links">
                  <div className="harvest-link">How it Works</div>
                  <div className="harvest-link">Buy $SALT</div>
                </div>
                <hr style={{ marginBottom: "30px" }} />
                <div className="community-collect">
                  <div className="community-links">
                    <div className="social-link">
                      <span className="social-icon">
                        <img
                          width={20}
                          height={20}
                          src={telegram}
                          alt="Telegram"
                        />
                      </span>
                    </div>
                    <div className="social-link">
                      <span className="social-icon">
                        <img width={20} height={20} src={tesla} alt="Tesla" />
                      </span>
                    </div>
                  </div>
                  <div className="community-links">
                    <div className="social-link">
                      <span className="term-text">Terms of Use</span>
                    </div>
                    <div className="term-link">
                      <span className="term-text">Privacy Policy</span>
                    </div>
                    <div className="term-link">
                      <span className="term-text">Cookie Policy</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="globe-container" style={getGlobeStyle()}>
          <div className={`globe globe-state-${currentState}`}>
            <div className="globe-placeholder">
              <img src={globe} alt="Globe" />
            </div>
          </div>
        </div>

        <img
          src={redshadow}
          alt="red shadow"
          className="red-shadow"
          style={shadowStyles.red}
        />
        <img
          src={blueshadow}
          alt="blue shadow"
          className="blue-shadow"
          style={shadowStyles.blue}
        />

        <img
          src={star}
          alt="star strike"
          className="star-strike"
          style={getStarStyle()}
        />
      </div>
    </div>
  );
};

export default ParalexSection;
