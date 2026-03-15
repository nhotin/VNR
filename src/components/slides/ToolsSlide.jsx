import { motion } from 'framer-motion'
import { slideVariants, fadeUp, staggerContainer, staggerItem } from '../../animations'

const tools = [
  {
    category: 'Nghiên cứu & Nội dung',
    items: [
      {
        name: 'Tài liệu giáo trình',
        desc: 'Giáo trình Lịch sử Đảng Cộng sản Việt Nam — nguồn tư liệu chính thống cho toàn bộ nội dung bài thuyết trình.',
        tag: 'Tài liệu gốc',
      },
      {
        name: 'Claude Opus 4.6 Thinking',
        desc: 'Mô hình AI của Anthropic, tổng hợp và viết nội dung thuyết trình từ tài liệu giáo trình.',
        tag: 'AI Content',
      },
    ],
  },
  {
    category: 'Thiết kế & Phát triển Web',
    items: [
      {
        name: 'Banana2',
        desc: 'Mô hình sinh ảnh AI — tạo toàn bộ hình ảnh minh họa lịch sử cho các slide (Hội nghị, Đại hội, Tổng tuyển cử, v.v.).',
        tag: 'AI Image Gen',
      },
      {
        name: 'Gemini 3 Flash',
        desc: 'Mô hình AI của Google — tinh chỉnh giao diện, tối ưu layout và responsive, cải thiện trải nghiệm người dùng.',
        tag: 'AI UI/UX',
      },
      {
        name: 'React + Vite + Framer Motion',
        desc: 'Framework phát triển web, xây dựng ứng dụng single-page và animations.',
        tag: 'Web Framework',
      },
      {
        name: 'Google Fonts (Be Vietnam Pro, Montserrat)',
        desc: 'Bộ font chữ tối ưu cho tiếng Việt — hiển thị dấu chính xác, dễ đọc trên mọi thiết bị.',
        tag: 'Typography',
      },
    ],
  },
  {
    category: 'Media & Podcast',
    items: [
      {
        name: 'NotebookLM (Google)',
        desc: 'Công cụ AI của Google — tạo podcast tự động từ nội dung bài thuyết trình, chuyển đổi tài liệu thành audio dạng hội thoại.',
        tag: 'AI Podcast',
      },
    ],
  },
]

export default function ToolsSlide({ direction }) {
  return (
    <motion.section
      className="slide tools-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          CÔNG CỤ & CÔNG NGHỆ
        </motion.div>

        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          Các công cụ sử dụng
        </motion.h2>

        <motion.p className="slide-lead" variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
          Tổng hợp toàn bộ công cụ và mô hình AI được sử dụng để tạo ra sản phẩm thuyết trình này
        </motion.p>

        <div className="tools-categories">
          {tools.map((cat, catIdx) => (
            <motion.div key={catIdx} className="tools-category" variants={fadeUp} initial="hidden" animate="visible" custom={0.8 + catIdx * 0.3}>
              <h3 className="cat-title">{cat.category}</h3>
              <motion.div className="tools-list" variants={staggerContainer} initial="hidden" animate="visible">
                {cat.items.map((item, idx) => (
                  <motion.div key={idx} className="tool-item glass-card" variants={staggerItem}>
                    <div className="glass-border" />
                    <div className="tool-header">
                      <h4>{item.name}</h4>
                      <span className="tool-tag">{item.tag}</span>
                    </div>
                    <p>{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
