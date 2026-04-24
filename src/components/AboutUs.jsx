import React from 'react';

export default function AboutUs() {
  return (
    <>
      <section className="section about-section">
        <div className="container about-grid">
          <div>
            <span className="section-eyebrow">About Us</span>
            <h2 className="section-heading">A Culinary Journey Through Vietnam</h2>
            <p className="section-text">
              Viet Green được tạo nên từ niềm tin rằng ẩm thực tuyệt vời kết nối con người. Những công thức gia truyền và nguyên liệu tươi sạch tạo nên nét riêng trong từng món.
            </p>
            <p className="section-text">
              Từ nước dùng hầm 24 giờ cho đến gỏi cuốn tươi mát, mỗi món ăn là lời mời trải nghiệm hồn Việt trong không gian ấm cúng.
            </p>
          </div>
          <div className="about-image-wrap">
            <img src="/pexels-quang-nguyen-vinh-222549-29000057.jpg" alt="Nhà hàng nội thất Việt Nam" />
            <div className="about-badge">
              <strong>24+</strong>
              <span>Năm xuất sắc</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section story-section">
        <div className="container story-grid">
          <div className="story-image-wrap">
            <img src="/images2362953_11a.jpg" alt="Đầu bếp đang nấu ăn" />
            <div className="story-tag">Award Winning Chef</div>
          </div>
          <div>
            <span className="section-eyebrow">Our Story</span>
            <h2 className="section-heading">A Story of Tradition and Freshness</h2>
            <p className="section-text">
              Bếp trưởng Nguyễn Văn Phúc mang hơn 20 năm kinh nghiệm vào từng món ăn. Ông tạo nên thực đơn vừa trân trọng quá khứ vừa gần gũi với hôm nay.
            </p>
            <p className="section-text">
              “Ẩm thực là ký ức. Mỗi thìa phở phải làm bạn cảm thấy như về nhà.”
            </p>
            <div className="feature-list">
              <span className="feature-item">Nguyên liệu farm-to-table</span>
              <span className="feature-item">Công thức gia truyền</span>
              <span className="feature-item">Nước dùng tự nhiên 100%</span>
              <span className="feature-item">Không dùng bột ngọt</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
