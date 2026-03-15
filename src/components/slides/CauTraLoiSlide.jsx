import { motion } from 'framer-motion'
import { slideVariants, fadeUp, staggerContainer, staggerItem, scaleIn } from '../../animations'

export default function CauTraLoiSlide({ direction }) {
  return (
    <motion.section
      className="slide cautraloi-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          PHẦN 3 • TRẢ LỜI CÂU HỎI KIẾN TẠO
        </motion.div>

        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          Tất yếu hay Sai lầm?
        </motion.h2>

        <motion.div className="answer-banner glass-card" variants={scaleIn} initial="hidden" animate="visible" custom={0.6}>
          <div className="glass-border" />
          <p className="banner-text">
            Cơ chế bao cấp từng là <strong className="green-text">TẤT YẾU</strong> trong chiến tranh, nhưng việc áp dụng nó trên phạm vi cả nước sau năm 1975 lại là một <strong className="red-text">SAI LẦM TỪ SỰ CHỦ QUAN</strong>.
          </p>
        </motion.div>

        <div className="cautraloi-main-grid">
          <motion.div className="verdict-columns-v" variants={staggerContainer} initial="hidden" animate="visible">
            <motion.div className="verdict-col glass-card" variants={staggerItem}>
              <div className="glass-border" />
              <div className="verdict-header green-header">
                <span className="verdict-tag green-text">TÍNH TẤT YẾU</span>
                <h3>Lựa chọn đúng trong thời chiến</h3>
              </div>
              <div className="verdict-body">
                <p>Trong 21 năm xây dựng chủ nghĩa xã hội ở miền Bắc thời chiến, chúng ta <strong>"vừa là tiền tuyến, vừa là hậu phương"</strong>. Trong điều kiện đó, không thể áp dụng các quy luật kinh tế và hạch toán kinh tế, mà tất yếu phải thực hành chính sách bao cấp để đáp ứng yêu cầu chi viện cho chiến trường, đánh thắng giặc Mỹ.</p>
              </div>
            </motion.div>

            <motion.div className="verdict-col glass-card" variants={staggerItem}>
              <div className="glass-border" />
              <div className="verdict-header red-header">
                <span className="verdict-tag red-text">TÍNH SAI LẦM</span>
                <h3>Sai lầm chủ quan khi hòa bình</h3>
              </div>
              <div className="verdict-body">
                <p>Sau 1975, đất nước đã hòa bình. Việc tiếp tục áp dụng máy móc mô hình thời chiến cho thời bình trên phạm vi toàn quốc, đi kèm với <strong>tư duy nóng vội, duy ý chí</strong> (như đẩy mạnh công nghiệp nặng quy mô lớn bất chấp thực tế) là đi ngược lại quy luật kinh tế. Bên cạnh nguyên nhân khách quan do chiến tranh và cấm vận, những khó khăn trầm trọng của nền kinh tế bắt nguồn từ nguyên nhân chủ quan là <strong>"những khuyết điểm, sai lầm của Đảng, Nhà nước về lãnh đạo và quản lý kinh tế, xã hội"</strong>. Chính Ban Chấp hành Trung ương Đảng đã tự phê bình, nhìn nhận thẳng thắn sai lầm này trước Đại hội V.</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="cautraloi-image-box glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={1.2}>
            <div className="glass-border" />
            <img src="/decision.png" alt="Từ bao cấp đến đổi mới" className="historical-photo" />
            <p className="photo-caption">Sự chuyển đổi từ kinh tế bao cấp sang thị trường tự do</p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
