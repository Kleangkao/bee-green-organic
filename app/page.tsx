import Image from "next/image";

const promises = [
  {
    number: "01",
    title: "เลือกอย่างใส่ใจ",
    body: "คัดสรรส่วนผสมโดยหลีกเลี่ยงสารเคมีร้ายแรงที่เป็นพิษต่อร่างกาย",
    tone: "mint",
  },
  {
    number: "02",
    title: "ธรรมชาติเท่าที่ทำได้",
    body: "เราให้ความสำคัญกับส่วนผสมจากธรรมชาติและความสบายใจของคนใช้",
    tone: "butter",
  },
  {
    number: "03",
    title: "ดีในราคาที่เข้าถึงได้",
    body: "เพราะผลิตภัณฑ์ดี ๆ ควรเป็นสิ่งที่ทุกคนมีโอกาสเลือกใช้ได้",
    tone: "peach",
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <a className="skip-link" href="#main-content">
        ข้ามไปยังเนื้อหา
      </a>

      <nav className="site-nav" aria-label="เมนูหลัก">
        <a className="brand-mark" href="#top" aria-label="Bee Green Organic หน้าแรก">
          <Image src="/bee-green-logo.jpg" alt="" width={52} height={52} priority unoptimized />
          <span>
            <strong>BEE GREEN</strong>
            <small>ORGANIC</small>
          </span>
        </a>
        <div className="nav-links">
          <a href="#products">ผลิตภัณฑ์</a>
          <a href="#story">เรื่องของเรา</a>
          <a className="nav-cta" href="#contact">ช่องทางสั่งซื้อ</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="organic-shape shape-one" aria-hidden="true" />
        <div className="organic-shape shape-two" aria-hidden="true" />
        <div className="organic-shape shape-three" aria-hidden="true" />
        <div className="hero-copy reveal">
          <p className="eyebrow"><span>✿</span> ด้วยความรัก จากธรรมชาติ</p>
          <h1>
            เลือกอย่างใส่ใจ
            <span>เพื่อให้คุณใช้ได้อย่างสบายใจ</span>
          </h1>
          <p className="hero-intro">
            ทุกผลิตภัณฑ์เริ่มจากการเลือกส่วนผสมที่ปลอดภัย
            เป็นธรรมชาติ และเหมาะกับการใช้ในทุกวัน
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#products">
              รู้จักผลิตภัณฑ์ <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#story">อ่านเรื่องราวของเรา</a>
          </div>
          <div className="hero-note">
            <span className="note-flower" aria-hidden="true">✤</span>
            <p><strong>คิดจาก California</strong><br />พัฒนาและทดสอบสูตรอย่างตั้งใจ</p>
          </div>
        </div>

        <div className="hero-visual reveal reveal-delay">
          <div className="image-frame">
            <Image
              src="/bee-green-products.jpg"
              alt="กลุ่มผลิตภัณฑ์ Bee Green Organic วางอยู่บนโต๊ะไม้ท่ามกลางสวน"
              fill
              sizes="(max-width: 900px) 92vw, 48vw"
              priority
              unoptimized
            />
          </div>
          <div className="floating-seal" aria-label="ผลิตภัณฑ์จากธรรมชาติ">
            <span>AS NATURAL</span>
            <strong>✿</strong>
            <span>AS IT CAN BE</span>
          </div>
          <div className="stitched-leaf leaf-a" aria-hidden="true" />
          <div className="stitched-leaf leaf-b" aria-hidden="true" />
        </div>
      </section>

      <section className="promise-section" aria-labelledby="promise-heading">
        <div className="section-heading centered">
          <p className="eyebrow">ความตั้งใจของเรา</p>
          <h2 id="promise-heading">สิ่งดี ๆ ที่เลือกได้อย่างสบายใจ</h2>
          <p>เบื้องหลังทุกผลิตภัณฑ์คือความตั้งใจง่าย ๆ ที่เราไม่เคยลดทอน</p>
        </div>
        <div className="promise-grid">
          {promises.map((item) => (
            <article className={`promise-card ${item.tone}`} key={item.number}>
              <span className="card-number">{item.number}</span>
              <div className="mini-bloom" aria-hidden="true">✿</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="featured-product" id="products" aria-labelledby="product-heading">
        <div className="product-visual">
          <div className="product-image-wrap">
            <Image
              src="/coconut-moisturizer.jpg"
              alt="ครีมมะพร้าวหน้านุ่ม Coconut Hydrating Facial Moisturizer"
              fill
              sizes="(max-width: 800px) 92vw, 50vw"
              unoptimized
            />
          </div>
          <span className="soft-sticker">หน้านุ่ม<br />ม้ากกก</span>
        </div>
        <div className="product-copy">
          <p className="eyebrow">ผลิตภัณฑ์แนะนำ</p>
          <h2 id="product-heading">ครีมมะพร้าว<br />หน้านุ่ม</h2>
          <p className="product-en">Coconut Hydrating Facial Moisturizer</p>
          <p className="product-description">
            มอยส์เจอไรเซอร์เนื้ออ่อนโยนที่รวมคุณค่าจากน้ำมันมะพร้าวออร์แกนิก
            และว่านหางจระเข้ออร์แกนิก ช่วยดูแลผิวให้สัมผัสนุ่มและชุ่มชื้น
          </p>
          <div className="ingredient-list" aria-label="ส่วนผสมสำคัญ">
            <span><i aria-hidden="true">01</i> น้ำมันมะพร้าวออร์แกนิก</span>
            <span><i aria-hidden="true">02</i> ว่านหางจระเข้ออร์แกนิก</span>
          </div>
          <a className="button button-muted" href="#contact" aria-disabled="true">
            ช่องทางสั่งซื้อกำลังเปิดให้บริการ
          </a>
        </div>
      </section>

      <section className="collection-section" aria-labelledby="collection-heading">
        <div className="collection-intro">
          <div>
            <p className="eyebrow">Bee Green Collection</p>
            <h2 id="collection-heading">ทุกวันของคุณ<br />ให้ธรรมชาติดูแล</h2>
          </div>
          <p>
            เรายังมีผลิตภัณฑ์อีกหลายชิ้นที่ตั้งใจทำขึ้นสำหรับการดูแลตัวเองและบ้าน
            รายละเอียดกำลังถูกจัดเตรียมให้ครบถ้วน
          </p>
        </div>
        <div className="collection-photo">
          <Image
            src="/bee-green-products.jpg"
            alt="ผลิตภัณฑ์ Bee Green Organic ทั้งคอลเลกชัน"
            fill
            sizes="92vw"
            unoptimized
          />
          <div className="photo-caption"><span>✿</span> ผลิตภัณฑ์เพิ่มเติมกำลังเตรียมข้อมูล</div>
        </div>
        <div className="placeholder-row" aria-label="ผลิตภัณฑ์ที่กำลังเตรียมข้อมูล">
          {["mint", "butter", "aqua"].map((tone, index) => (
            <article className={`placeholder-card ${tone}`} key={tone}>
              <span className={`bottle bottle-${index + 1}`} aria-hidden="true"><i /></span>
              <div>
                <p>Bee Green Organic</p>
                <h3>กำลังเตรียมข้อมูล</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story-section" id="story" aria-labelledby="story-heading">
        <div className="story-mark" aria-hidden="true">
          <Image src="/bee-green-logo.jpg" alt="" width={210} height={210} unoptimized />
        </div>
        <div className="story-copy">
          <p className="eyebrow">จุดเริ่มต้นของ Bee Green</p>
          <h2 id="story-heading">เริ่มจากความใส่ใจ<br />ที่อยากส่งต่อ</h2>
          <p>
            Bee Green เริ่มจากความตั้งใจที่อยากให้คนใกล้ตัวได้ใช้สิ่งดี ๆ
            ก่อนจะเติบโตเป็นความใส่ใจที่อยากส่งต่อให้กับทุกคน
            เราจึงเลือกส่วนผสมของทุกผลิตภัณฑ์อย่างพิถีพิถัน
            ให้ปลอดภัยและเป็นธรรมชาติมากที่สุดเท่าที่จะทำได้
          </p>
          <blockquote>
            “เราทำ Bee Green ให้ทุกคน<br />ด้วยความใส่ใจแบบเดียวกับที่เลือกให้คนใกล้ตัวใช้”
          </blockquote>
        </div>
        <div className="story-decoration" aria-hidden="true">
          <span>✿</span><span>✿</span><span>✿</span>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-heading">
        <div className="contact-inner">
          <span className="contact-flower" aria-hidden="true">✿</span>
          <p className="eyebrow">พบกันเร็ว ๆ นี้</p>
          <h2 id="contact-heading">ให้ Bee Green<br />เป็นอีกหนึ่งความสบายใจ</h2>
          <p>ช่องทางสั่งซื้อผ่าน LINE กำลังเปิดให้บริการ</p>
          <span className="coming-soon-button">LINE • COMING SOON</span>
        </div>
      </section>

      <footer>
        <a className="footer-brand" href="#top">
          <Image src="/bee-green-logo.jpg" alt="Bee Green Organic" width={68} height={68} unoptimized />
        </a>
        <p>ผลิตภัณฑ์ที่เลือกด้วยความรัก เพื่อคุณและโลกใบนี้</p>
        <p className="copyright">© 2026 BEE GREEN ORGANIC</p>
      </footer>
    </main>
  );
}
