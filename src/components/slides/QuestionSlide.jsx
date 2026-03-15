import { motion } from 'framer-motion'
import { slideVariants, fadeUp, scaleIn } from '../../animations'

export default function QuestionSlide({ direction }) {
  return (
    <motion.section
      className="slide question-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          CHỦ ĐỀ & CÂU HỎI KIẾN TẠO
        </motion.div>

        <motion.div className="question-card glass-card" variants={scaleIn} initial="hidden" animate="visible" custom={0.5}>
          <div className="glass-border" />
          <div className="quote-mark">"</div>
          <blockquote className="question-text">
            Việc tiến hành cơ chế kinh tế bao cấp trên phạm vi cả nước sau năm 1975 có phải là một{' '}
            <motion.em
              className="highlight red"
              initial={{ backgroundSize: '0% 100%' }}
              animate={{ backgroundSize: '100% 100%' }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              sai lầm
            </motion.em>{' '}
            trong lãnh đạo kinh tế, hay là một{' '}
            <motion.em
              className="highlight gold"
              initial={{ backgroundSize: '0% 100%' }}
              animate={{ backgroundSize: '100% 100%' }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              lựa chọn tất yếu
            </motion.em>{' '}
            trong điều kiện lịch sử cụ thể lúc bấy giờ?
          </blockquote>
        </motion.div>

        <motion.p className="question-context" variants={fadeUp} initial="hidden" animate="visible" custom={2}>
          Sau khi đất nước thống nhất, Đảng chủ trương mở rộng cơ chế kinh tế kế hoạch hóa tập trung, bao cấp nhằm nhanh chóng khôi phục, phát triển sản xuất và xây dựng nền kinh tế xã hội chủ nghĩa thống nhất. Tuy nhiên, cơ chế này về sau bộc lộ nhiều hạn chế, dẫn đến trì trệ và khủng hoảng.
        </motion.p>

        <motion.div className="requirement-box glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={3}>
          <div className="glass-border" />
          <div className="requirement-text">
            <strong>Yêu cầu:</strong> Trình bày chủ trương xây dựng và phát triển kinh tế trong giai đoạn 1975–1986, phân tích hoàn cảnh, mục tiêu và kết quả thực hiện cơ chế bao cấp, từ đó đưa ra nhận định cá nhân về tính tất yếu hay hạn chế của chủ trương này trong tiến trình phát triển đất nước.
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
