import { motion } from 'framer-motion'
import { slideVariants, fadeUp, staggerContainer, staggerItem } from '../../animations'

const policies = [
  {
    index: '01',
    title: 'Ưu tiên phát triển Công nghiệp nặng',
    text: 'Tập trung nguồn lực xây dựng nền tảng công nghiệp, coi đây là <strong>đòn bẩy</strong> chính để kéo toàn bộ nền kinh tế đi lên.',
    type: 'focus'
  },
  {
    index: '02',
    title: 'Cơ cấu kinh tế Nông - Công nghiệp',
    text: 'Sự kết hợp nông nghiệp và công nghiệp nhằm tạo ra một <strong>chu trình khép kín</strong>, tự cung tự cấp.',
    type: 'structure'
  },
  {
    index: '03',
    title: 'Cơ chế kế hoạch hóa tập trung',
    text: 'Duy trì sự <strong>quản lý tuyệt đối</strong> của nhà nước thông qua các chỉ tiêu pháp lệnh, xóa bỏ kinh tế thị trường.',
    type: 'warning'
  }
]

export default function DaiHoiIVSlide({ direction }) {
  return (
    <motion.section
      className="slide daihoi-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.2} style={{ fontSize: '2rem' }}>
          Đại hội Đảng IV (12/1976)
        </motion.h2>

        <div className="dh-layout">
          <motion.div className="dh-image-box glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={0.4}>
            <div className="glass-border" />
            <img src="/dai_hoi_iv.png" alt="Đại hội IV" className="dh-photo" />
            <p className="photo-caption">Quang cảnh Đại hội đại biểu toàn quốc lần thứ IV</p>
          </motion.div>

          <div className="dh-right">
            <motion.div className="dh-policies" variants={staggerContainer} initial="hidden" animate="visible">
              {policies.map((p, idx) => (
                <motion.div key={idx} className={`dh-policy glass-card ${p.type}`} variants={staggerItem}>
                  <div className="glass-border" />
                  <div className="dh-policy-head">
                    <span className="dh-num">#{p.index}</span>
                    <h3>{p.title}</h3>
                  </div>
                  <p dangerouslySetInnerHTML={{ __html: p.text }} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div className="dh-limitation" variants={fadeUp} initial="hidden" animate="visible" custom={1.2}>
              <div className="dh-limit-bar" />
              <div className="dh-limit-content">
                <h4>Hạn chế nghiêm trọng</h4>
                <p>Đảng chưa tổng kết kinh nghiệm 21 năm xây dựng CNXH ở miền Bắc thời chiến, không phát hiện ra khuyết tật của mô hình bao cấp khi áp dụng vào thời bình, dẫn đến sự <strong>chủ quan, nóng vội</strong> và đề ra các chỉ tiêu vượt quá khả năng thực tế.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
