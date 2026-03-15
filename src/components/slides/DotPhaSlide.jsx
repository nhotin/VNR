import { motion } from 'framer-motion'
import { slideVariants, fadeUp, staggerContainer, staggerItem } from '../../animations'

const breakthroughs = [
  {
    year: '8/1979',
    title: 'Hội nghị Trung ương 6',
    text: 'Chủ trương "sản xuất bung ra", xóa bỏ trạm kiểm soát để người sản xuất tự do trao đổi ngoài thị trường.',
    accent: '#da251d'
  },
  {
    year: '1/1981',
    title: 'Chỉ thị 100-CT/TW',
    text: 'Chấp nhận khoán sản phẩm trong nông nghiệp, giúp sản lượng lương thực tăng mạnh lên 17 triệu tấn/năm.',
    accent: '#27ae60'
  },
  {
    year: '1981',
    title: 'Quyết định 25/26-CP',
    text: 'Trao quyền chủ động kinh doanh và trả lương khoán trong công nghiệp, tạo động lực mới cho sản xuất.',
    accent: '#2980b9'
  },
]

export default function DotPhaSlide({ direction }) {
  return (
    <motion.section
      className="slide dotpha-slide highlight-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          PHẦN 3 • ĐỘT PHÁ VÀ TRẢ LỜI CÂU HỎI KIẾN TẠO
        </motion.div>

        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          Những bước đột phá đầu tiên
        </motion.h2>

        <div className="dotpha-main-content">
          <motion.div className="milestones-vertical-light" variants={staggerContainer} initial="hidden" animate="visible">
            {breakthroughs.map((b, idx) => (
              <motion.div key={idx} className="milestone-row-v" variants={staggerItem}>
                <div className="milestone-time-v">
                  <span className="ms-year-v">{b.year}</span>
                  <span className="ms-month-v">{b.month}</span>
                </div>

                <div className="ms-connector-v">
                  <div className="ms-dot-v" style={{ backgroundColor: b.accent }} />
                  {idx < breakthroughs.length - 1 && <div className="ms-line-v" />}
                </div>

                <div className="ms-content-v glass-card">
                  <div className="glass-border" />
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="dotpha-image-box glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={0.8}>
            <div className="glass-border" />
            <img src="/reform.png" alt="Cải cách kinh tế" className="historical-photo" />
            <p className="photo-caption">Sức sống mới từ những quyết sách "bung ra" trong sản xuất</p>
          </motion.div>
        </div>

        <motion.div className="closing-banner glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={1.5}>
          <div className="glass-border" />
          <p>
            Những quyết sách này khẳng định bài học: <strong>Thực tiễn là tiêu chuẩn của chân lý</strong>.
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}
