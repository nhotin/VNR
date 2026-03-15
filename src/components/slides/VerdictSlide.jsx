import { motion } from 'framer-motion'
import { slideVariants, fadeUp, slideInLeft, slideInRight, staggerContainer, staggerItem } from '../../animations'

export default function VerdictSlide({ direction }) {
  return (
    <motion.section
      className="slide verdict-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          PHẦN 3 • NHẬN ĐỊNH
        </motion.div>
        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          Tính tất yếu & Hạn chế
        </motion.h2>

        <motion.p className="verdict-intro" variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
          Cơ chế kế hoạch hóa tập trung, bao cấp không hoàn toàn là một sai lầm ngay từ đầu mà có những cơ sở khách quan để tồn tại trong một giai đoạn nhất định.
        </motion.p>

        <div className="verdict-columns">
          <motion.div className="verdict-col green-col glass-card" variants={slideInLeft} initial="hidden" animate="visible" custom={1}>
            <div className="glass-border" />
            <div className="verdict-header">
              <h3>Về tính tất yếu</h3>
              <p className="verdict-sub">Lựa chọn mang tính lịch sử</p>
            </div>
            <motion.div className="verdict-points" variants={staggerContainer} initial="hidden" animate="visible">
              {[
                { title: 'Di sản từ thời chiến', text: 'Cơ chế này đã hình thành và được duy trì trong suốt 21 năm xây dựng CNXH ở miền Bắc để đáp ứng nhu cầu thời chiến. Nhà nước cần tập trung toàn bộ nguồn lực để chi viện cho tiền tuyến và đảm bảo các nhu cầu thiết yếu nhất thông qua hệ thống phân phối tem phiếu.' },
                { title: 'Điều kiện sau năm 1975', text: 'Việt Nam đối mặt với nền kinh tế kiệt quệ do hậu quả 30 năm chiến tranh, thiếu hụt tài nguyên nghiêm trọng và bị bao vây cấm vận. Phân phối tập trung là phương thức tối ưu duy nhất lúc bấy giờ.' },
                { title: 'Bảo vệ Tổ quốc', text: 'Duy trì cơ chế tập trung nhằm phục vụ mục tiêu huy động sức mạnh tổng lực cho các cuộc chiến tranh bảo vệ biên giới phía Tây Nam và phía Bắc.' },
              ].map((point, idx) => (
                <motion.div key={idx} className="verdict-point" variants={staggerItem}>
                  <span className="point-marker green-marker">{idx + 1}</span>
                  <div>
                    <h4>{point.title}</h4>
                    <p>{point.text}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="verdict-col red-col glass-card" variants={slideInRight} initial="hidden" animate="visible" custom={1}>
            <div className="glass-border" />
            <div className="verdict-header">
              <h3>Về hạn chế và sai lầm</h3>
              <p className="verdict-sub">Nguyên nhân dẫn đến khủng hoảng</p>
            </div>
            <motion.div className="verdict-points" variants={staggerContainer} initial="hidden" animate="visible">
              {[
                { title: 'Duy trì cơ chế bao cấp quá lâu', text: 'Sai lầm lớn nhất là duy trì cơ chế tập trung quan liêu, bao cấp ngay cả khi đã hòa bình. Nền kinh tế không thể chuyển sang hạch toán kinh doanh thực sự.' },
                { title: 'Tư duy chủ quan, nóng vội và duy ý chí', text: 'Quá nôn nóng đưa đất nước tiến nhanh lên nền sản xuất lớn XHCN, bỏ qua các bước đi trung gian cần thiết. Đặt mục tiêu vượt xa khả năng thực tế.' },
                { title: 'Triệt tiêu động lực sản xuất', text: 'Phân phối bình quân không khuyến khích sáng tạo, hạch toán kinh tế chỉ là hình thức. Lạm phát tăng cao phi mã lên đến 774% năm 1986.' },
                { title: 'Sai lầm trong cải tạo và quản lý', text: 'Nóng vội xóa bỏ các thành phần kinh tế tư nhân và áp đặt mô hình hợp tác xã một cách cứng nhắc, gây tổn hại lực lượng sản xuất.' },
              ].map((point, idx) => (
                <motion.div key={idx} className="verdict-point" variants={staggerItem}>
                  <span className="point-marker red-marker">{idx + 1}</span>
                  <div>
                    <h4>{point.title}</h4>
                    <p>{point.text}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
