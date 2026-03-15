import { motion } from 'framer-motion'
import { slideVariants, fadeUp, staggerContainer, staggerItem } from '../../animations'

const stages = [
  {
    date: '8/1975',
    title: 'Hội nghị TW 24',
    text: 'Đề ra chủ trương hoàn thành thống nhất nước nhà, đưa cả nước tiến nhanh, tiến mạnh, tiến vững chắc lên CNXH.',
    color: '#da251d'
  },
  {
    date: '11/1975',
    title: 'Hội nghị Hiệp thương',
    text: 'Tổ chức tại Sài Gòn, khẳng định: "Nước Việt Nam là một, dân tộc Việt Nam là một, nước nhà cần sớm thống nhất về mặt nhà nước".',
    color: '#e67e22'
  },
  {
    date: '4/1976',
    title: 'Tổng tuyển cử',
    text: 'Hơn 23 triệu cử tri (98,77%) đi bầu, thành công rực rỡ trong việc bầu ra Quốc hội chung cho cả nước.',
    color: '#27ae60'
  },
  {
    date: '7/1976',
    title: 'CHXHCN Việt Nam',
    text: 'Quốc hội khóa VI đổi tên nước, quy định Quốc kỳ, Quốc ca, và đổi tên Sài Gòn thành TP. Hồ Chí Minh.',
    color: '#2980b9'
  }
]

export default function ThongNhatSlide({ direction }) {
  return (
    <motion.section
      className="slide thongnhat-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          PHẦN 1 • BỐI CẢNH VÀ THỐNG NHẤT ĐẤT NƯỚC
        </motion.div>

        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          Tiến trình Thống nhất đất nước
        </motion.h2>

        <div className="tn-layout">
          <motion.div className="tn-image-box glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
            <div className="glass-border" />
            <img src="/reunification.png" alt="Thống nhất đất nước" className="tn-photo" />
            <p className="photo-caption">Nhân dân cả nước vỡ òa trong niềm vui thống nhất</p>
          </motion.div>

          <motion.div className="tn-timeline" variants={staggerContainer} initial="hidden" animate="visible">
            {stages.map((s, idx) => (
              <motion.div key={idx} className="tn-step" variants={staggerItem}>
                <div className="tn-dot-col">
                  <div className="tn-dot" style={{ backgroundColor: s.color }} />
                  {idx < stages.length - 1 && <div className="tn-line" />}
                </div>
                <div className="tn-card glass-card">
                  <div className="glass-border" />
                  <div className="tn-card-head">
                    <span className="tn-date" style={{ color: s.color }}>{s.date}</span>
                    <h3>{s.title}</h3>
                  </div>
                  <p>{s.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div className="highlight-banner glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={1.5}>
          <div className="glass-border" />
          <p>Sự thống nhất về mặt nhà nước là <strong>nền tảng pháp lý</strong> vững chắc để cả nước bước vào thời kỳ xây dựng CNXH.</p>
        </motion.div>
      </div>
    </motion.section>
  )
}
