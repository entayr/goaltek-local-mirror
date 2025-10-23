// /Users/entayr/goaltek-local/frontend/components/site/Footer.tsx
export default function Footer() {
  return (
    <>
      <section className="goaltek-cta">
        <div className="goaltek-cta__inner">
          <div className="goaltek-cta__text">
            For more product details, click the button and contact us
          </div>
          <a
            href="/https_/goaltek.cn/contact-us/"
            className="goaltek-cta__button btn btn-style-default btn-shape-round btn-size-default"
          >
            Contact Us
          </a>
        </div>
      </section>

      <footer className="footer-container site-footer color-scheme-light">
        <div className="footer-inner container">
          <img
            src="/https_/goaltek.cn/wp-content/uploads/2023/10/footer-logo-light.png"
            alt="Goaltek logo"
            className="footer-logo"
            width={200}
            height={57}
          />

          <div className="footer-grid">
            <div className="footer-col footer-col--about">
              <div className="footer-slogan">Safety Lighting Each and Every Day</div>
              <address className="footer-address">
                Unit 10, 4/F, Bldg. A, Huafeng HQ,
                <br />
                Xixiang, Bao&apos;an, Shenzhen, China
              </address>
            </div>

            <div className="footer-col footer-col--products">
              <div className="footer-title">Products</div>
              <ul className="footer-links">
                <li><a href="/https_/goaltek.cn/torches/">Torches</a></li>
                <li><a href="/https_/goaltek.cn/handlamps/">Handlamps</a></li>
                <li><a href="/https_/goaltek.cn/headtorches/">Headtorches</a></li>
                <li><a href="/https_/goaltek.cn/light-towers/">Mobile Lights</a></li>
                <li><a href="/https_/goaltek.cn/accessories/">Accessories</a></li>
              </ul>
            </div>

            <div className="footer-col footer-col--help">
              <div className="footer-title">Helping Center</div>
              <ul className="footer-links">
                <li><a href="/https_/goaltek.cn/download/">Download</a></li>
                <li><a href="/https_/goaltek.cn/about-us/">About Goaltek</a></li>
                <li><a href="/https_/goaltek.cn/contact-us/">Contact</a></li>
              </ul>
              <div className="footer-social">
                <a href="https://www.linkedin.com/company/goaltek/" aria-label="LinkedIn" rel="nofollow">
                  <img
                    src="/https_/goaltek.cn/wp-content/uploads/2023/10/linkedin.svg"
                    alt="LinkedIn"
                    width={24}
                    height={24}
                  />
                </a>
                <a href="https://www.youtube.com/@goaltek" aria-label="YouTube" rel="nofollow">
                  <img
                    src="/https_/goaltek.cn/wp-content/uploads/2023/10/youtube.svg"
                    alt="YouTube"
                    width={24}
                    height={24}
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">© Goaltek</div>
        </div>
      </footer>
    </>
  );
}
