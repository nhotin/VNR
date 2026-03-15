import { motion } from 'framer-motion'
import { slideVariants, fadeUp, slideInLeft, slideInRight } from '../../animations'

export default function AnalysisSlide({ direction }) {
  return (
    <motion.section
      className="slide analysis-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          PHẦN 2 • PHÂN TÍCH CƠ CHẾ BAO CẤP
        </motion.div>

        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          Hoàn cảnh, Mục tiêu và Kết quả
        </motion.h2>

        <div className="analysis-layout">
          <motion.div className="analysis-image" variants={slideInLeft} initial="hidden" animate="visible" custom={0.8}>
            <div className="image-frame glass-frame">
              <motion.img src="/tem_phieu.png" alt="Cửa hàng phân phối thực phẩm Nhà nước" whileHover={{ scale: 1.03 }} />
              <div className="image-caption">Hệ thống tem phiếu và phân phối bình quân</div>
            </div>
          </motion.div>

          <motion.div className="analysis-content" variants={slideInRight} initial="hidden" animate="visible" custom={1}>
            <div className="analysis-block">
              <h3><span className="block-num">01</span> Hoàn cảnh ra đời</h3>
              <p>Cơ chế kế hoạch hóa tập trung, bao cấp thực chất đã <strong>hình thành và phát huy tác dụng nhất định trong thời kỳ chiến tranh</strong> để tập trung nguồn lực cho tiền tuyến. Sau năm 1975, trong điều kiện đất nước vừa hòa bình nhưng lại gặp khó khăn do hậu quả chiến tranh, bị bao vây cấm vận và chiến tranh biên giới, cơ chế này đã được áp dụng rộng rãi trên phạm vi cả nước.</p>
            </div>
            <div className="analysis-block">
              <h3><span className="block-num">02</span> Mục tiêu</h3>
              <div className="objectives-row">
                <motion.div className="obj-item glass-card" whileHover={{ y: -3, borderColor: 'rgba(212,168,67,0.25)' }}>
                  <div className="glass-border" />
                  <span>Huy động tối đa nguồn lực cho nhiệm vụ khôi phục kinh tế, xây dựng cơ sở vật chất của CNXH</span>
                </motion.div>
                <motion.div className="obj-item glass-card" whileHover={{ y: -3, borderColor: 'rgba(212,168,67,0.25)' }}>
                  <div className="glass-border" />
                  <span>Đảm bảo nhu cầu thiết yếu cho đời sống nhân dân thông qua hệ thống tem phiếu và phân phối bình quân</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
