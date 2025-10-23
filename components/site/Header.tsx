// /Users/entayr/goaltek-local/frontend/components/site/Header.tsx
import Image from "next/image";
import Link from "next/link";

const CONTACT_LINE = (
  <>
    Tel: (+7) 911-9275420{"\u00a0"}Email:{" "}
    <a className="gt-top-contact__link" href="mailto:info@goaltek.ru">
      info@goaltek.ru
    </a>
  </>
);

export default function Header() {
  return (
    <header className="whb-header whb-overcontent whb-sticky-prepared">
      <div className="whb-main-header">
        <div className="whb-row whb-top-bar whb-sticky-row whb-with-bg whb-without-border whb-color-dark">
          <div className="container">
            <div className="whb-flex-row whb-top-bar-inner">
              <div className="whb-column whb-col-left whb-visible-lg">
                <div className="wd-header-text reset-last-child wd-inline">
                  <p className="gt-top-contact">
                    <strong>{CONTACT_LINE}</strong>
                  </p>
                </div>
              </div>

              <div className="whb-column whb-col-center whb-visible-lg whb-empty-column" />

              <div className="whb-column whb-col-right whb-visible-lg">
                <div className="wd-social-icons wd-style-default wd-shape-circle text-center">
                  <a
                    rel="noopener noreferrer nofollow"
                    href="https://www.youtube.com/@goaltek"
                    target="_blank"
                    className="wd-social-icon social-youtube"
                    aria-label="YouTube social link"
                  >
                    <span className="wd-icon" />
                  </a>
                  <a
                    rel="noopener noreferrer nofollow"
                    href="https://www.linkedin.com/company/goaltek/"
                    target="_blank"
                    className="wd-social-icon social-linkedin"
                    aria-label="Linkedin social link"
                  >
                    <span className="wd-icon" />
                  </a>
                </div>
              </div>

              <div className="whb-column whb-col-mobile whb-hidden-lg">
                <div className="wd-header-text reset-last-child">
                  <p className="gt-top-contact">
                    <strong>{CONTACT_LINE}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="whb-row whb-general-header whb-sticky-row whb-without-bg whb-without-border whb-color-light">
          <div className="container">
            <div className="whb-flex-row whb-general-header-inner">
              <div className="whb-column whb-col-left whb-visible-lg">
                <div className="site-logo">
                  <Link
                    href="/https_/goaltek.cn/"
                    className="wd-logo wd-main-logo"
                    aria-label="Site logo"
                  >
                    <Image
                      src="/https_/goaltek.cn/wp-content/uploads/2023/10/GTK-logo-黄灯白字-350x1001-1.png"
                      alt="GOALTEK"
                      width={200}
                      height={57}
                      priority
                    />
                  </Link>
                </div>
              </div>

              <div className="whb-column whb-col-center whb-visible-lg">
                <nav
                  className="wd-header-nav wd-header-main-nav wd-inline wd-design-1 wd-with-overlay text-center"
                  role="navigation"
                  aria-label="Main navigation"
                >
                  <ul
                    id="menu-main-menu"
                    className="menu wd-nav wd-nav-main wd-style-underline wd-gap-m"
                  >
                    <li className="menu-item menu-item-has-children menu-simple-dropdown wd-event-hover item-level-0">
                      <a href="/https_/goaltek.cn/torches/" className="woodmart-nav-link">
                        <span className="nav-link-text">Torches</span>
                      </a>
                      <div className="wd-dropdown-menu wd-dropdown color-scheme-light">
                        <div className="wd-entry-content container">
                          <ul className="wd-sub-menu color-scheme-light">
                            <li className="menu-item item-level-1 wd-event-hover">
                              <a
                                href="/https_/goaltek.cn/torches/ex-proof-torches/"
                                className="woodmart-nav-link"
                              >
                                Ex-proof Torches
                              </a>
                            </li>
                            <li className="menu-item item-level-1 wd-event-hover">
                              <a
                                href="/https_/goaltek.cn/torches/industrial-torches/"
                                className="woodmart-nav-link"
                              >
                                Industrial Torches
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item menu-item-has-children menu-simple-dropdown wd-event-hover item-level-0">
                      <a href="/https_/goaltek.cn/handlamps/" className="woodmart-nav-link">
                        <span className="nav-link-text">Handlamps</span>
                      </a>
                      <div className="wd-dropdown-menu wd-dropdown color-scheme-light">
                        <div className="wd-entry-content container">
                          <ul className="wd-sub-menu color-scheme-light">
                            <li className="menu-item item-level-1 wd-event-hover">
                              <a
                                href="/https_/goaltek.cn/handlamps/ex-proof-handlamps/"
                                className="woodmart-nav-link"
                              >
                                Ex-proof Handlamps
                              </a>
                            </li>
                            <li className="menu-item item-level-1 wd-event-hover">
                              <a
                                href="/https_/goaltek.cn/handlamps/industrial-handlamps/"
                                className="woodmart-nav-link"
                              >
                                Industrial Handlamps
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item menu-item-has-children menu-simple-dropdown wd-event-hover item-level-0">
                      <a href="/https_/goaltek.cn/headtorches/" className="woodmart-nav-link">
                        <span className="nav-link-text">Headtorches</span>
                      </a>
                      <div className="wd-dropdown-menu wd-dropdown color-scheme-light">
                        <div className="wd-entry-content container">
                          <ul className="wd-sub-menu color-scheme-light">
                            <li className="menu-item item-level-1 wd-event-hover">
                              <a
                                href="/https_/goaltek.cn/headtorches/ex-proof-headtorches/"
                                className="woodmart-nav-link"
                              >
                                Ex-proof Headtorches
                              </a>
                            </li>
                            <li className="menu-item item-level-1 wd-event-hover">
                              <a
                                href="/https_/goaltek.cn/headtorches/industrial-headtorches/"
                                className="woodmart-nav-link"
                              >
                                Industrial Headtorches
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item menu-item-has-children menu-simple-dropdown wd-event-hover item-level-0">
                      <a href="/https_/goaltek.cn/light-towers/" className="woodmart-nav-link">
                        <span className="nav-link-text">Mobile Lights</span>
                      </a>
                      <div className="wd-dropdown-menu wd-dropdown color-scheme-light">
                        <div className="wd-entry-content container">
                          <ul className="wd-sub-menu color-scheme-light">
                            <li className="menu-item item-level-1 wd-event-hover">
                              <a
                                href="/https_/goaltek.cn/light-towers/ex-proof-light-towers/"
                                className="woodmart-nav-link"
                              >
                                Ex-proof Mobile Lights
                              </a>
                            </li>
                            <li className="menu-item item-level-1 wd-event-hover">
                              <a
                                href="/https_/goaltek.cn/light-towers/industrial-light-towers/"
                                className="woodmart-nav-link"
                              >
                                Industrial Mobile Lights
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item menu-item-has-children menu-simple-dropdown wd-event-hover item-level-0">
                      <a href="/https_/goaltek.cn/all-products/" className="woodmart-nav-link">
                        <span className="nav-link-text">ALL</span>
                      </a>
                    </li>
                    <li className="menu-item item-level-0 menu-simple-dropdown wd-event-hover">
                      <a href="/https_/goaltek.cn/download/" className="woodmart-nav-link">
                        <span className="nav-link-text">Download</span>
                      </a>
                    </li>
                    <li className="menu-item item-level-0 menu-simple-dropdown wd-event-hover">
                      <a href="/https_/goaltek.cn/about-us/" className="woodmart-nav-link">
                        <span className="nav-link-text">About Goaltek</span>
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>

              <div className="whb-column whb-col-right whb-visible-lg">
                <div id="wd-68e226a2859c9" className="wd-button-wrapper text-center">
                  <a
                    href="/https_/goaltek.cn/contact-us/"
                    className="btn btn-style-default btn-shape-round btn-size-default"
                    title="Contact Us"
                  >
                    Contact Us
                  </a>
                </div>
                <div
                  className="wd-header-search wd-tools-element wd-design-1 wd-style-icon wd-display-full-screen"
                  title="Search"
                >
                  <a href="#" rel="nofollow" aria-label="Search">
                    <span className="wd-tools-icon" />
                    <span className="wd-tools-text">Search</span>
                  </a>
                </div>
              </div>

              <div className="whb-column whb-mobile-left whb-hidden-lg">
                <div className="wd-tools-element wd-header-mobile-nav wd-style-icon wd-design-1">
                  <a href="#" rel="nofollow" aria-label="Open mobile menu">
                    <span className="wd-tools-icon" />
                    <span className="wd-tools-text">Menu</span>
                  </a>
                </div>
              </div>
              <div className="whb-column whb-mobile-center whb-hidden-lg">
                <div className="site-logo">
                  <Link
                    href="/https_/goaltek.cn/"
                    className="wd-logo wd-main-logo"
                    aria-label="Site logo"
                  >
                    <Image
                      src="/https_/goaltek.cn/wp-content/uploads/2023/10/GTK-logo-黄灯白字-350x1001-1.png"
                      alt="GOALTEK"
                      width={150}
                      height={43}
                    />
                  </Link>
                </div>
              </div>
              <div className="whb-column whb-mobile-right whb-hidden-lg whb-empty-column" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
