/**
 * ITE302c - Ethics in IT (408 câu hỏi trắc nghiệm)
 * Tự động sinh từ ITE302c.txt & ite302c_full_answers_verified.md
 */
window.SUBJECT_ITE302C = {
  "id": "ite302c",
  "name": "ITE302c - Ethics in IT",
  "shortName": "ITE302c",
  "subtitle": "Ethics in IT • 408 Câu Hỏi Trắc Nghiệm Chuẩn",
  "description": "Bộ 408 câu hỏi trắc nghiệm ôn tập môn Ethics in IT (ITE302c) có đáp án đã kiểm chứng.",
  "hasChapters": false,
  "chapters": [],
  "questions": [
    {
      "id": 1,
      "orig_num": 1,
      "chapter": 1,
      "question": "An example of a public dataset at risk of an algorithmic privacy violation is the",
      "options": [
        {
          "letter": "A",
          "text": "Google Maps satellite view dataset"
        },
        {
          "letter": "B",
          "text": "Google search view dataset"
        },
        {
          "letter": "C",
          "text": "Stanford hospital dataset"
        },
        {
          "letter": "D",
          "text": "Fidelity Bank lending dataset"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Tập dữ liệu ảnh vệ tinh công khai (Google Maps satellite view) có thể bị các thuật toán học sâu khai thác để suy luận thông tin nhạy cảm (như vị trí tài sản, hành vi sinh hoạt, thu nhập hộ gia đình) mà không cần truy cập dữ liệu riêng tư trực tiếp — ví dụ điển hình về *algorithmic privacy violation* trong chương trình [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và ngân hàng câu hỏi [ITE303c/ITE302c](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 2,
      "orig_num": 2,
      "chapter": 1,
      "question": "During cross-validation, which of the following dataset splits is used to tune the performance of a model?",
      "options": [
        {
          "letter": "A",
          "text": "Training set"
        },
        {
          "letter": "B",
          "text": "Test set"
        },
        {
          "letter": "C",
          "text": "Validation test"
        },
        {
          "letter": "D",
          "text": "Unit test"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong kiểm định chéo (cross-validation), tập *training set* dùng để huấn luyện, *validation set* dùng để tinh chỉnh siêu tham số và hiệu năng mô hình, còn *test set* dùng để đánh giá cuối cùng trên dữ liệu chưa từng thấy — chuẩn thực hành học máy trong [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/).\ný chỉ Validation set"
    },
    {
      "id": 3,
      "orig_num": 3,
      "chapter": 1,
      "question": "Which of the following are potential ethical benefits of conducting pilot testing prior to the release of emerging technologies? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "It certifies that a product's developers are legally accountable."
        },
        {
          "letter": "B",
          "text": "It minimizes the impact of any ethical issues which may emerge."
        },
        {
          "letter": "C",
          "text": "It demonstrates that the system is functional as early as possible in order to satisfy senior management and investor stakeholders."
        },
        {
          "letter": "D",
          "text": "It reveals any gaps in accountability or auditability."
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Thử nghiệm thí điểm (pilot testing) giới hạn phạm vi triển khai để giảm thiểu tác hại nếu sự cố đạo đức phát sinh và giúp phát hiện sớm các lỗ hổng về trách nhiệm giải trình (accountability) cũng như khả năng kiểm toán (auditability) theo chuẩn [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 4,
      "orig_num": 4,
      "chapter": 1,
      "question": "Why is it important to consider Goodhart's law?",
      "options": [
        {
          "letter": "A",
          "text": "A model might optimize one metric at the expense of others."
        },
        {
          "letter": "B",
          "text": "A model might be ineffective in its application domain."
        },
        {
          "letter": "C",
          "text": "A model might change its task from classification to regression, or vice versa."
        },
        {
          "letter": "D",
          "text": "A model very famous and can be apply to all domain."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Định luật Goodhart phát biểu: *\"Khi một thước đo trở thành mục tiêu, nó không còn là thước đo tốt nữa.\"* Trong AI, tối ưu hóa cực đoan một chỉ số (như độ chính xác hoặc lượt nhấp) thường làm tổn hại các mục tiêu đạo đức khác như công bằng hay an toàn — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 5,
      "orig_num": 5,
      "chapter": 1,
      "question": "Which of the following elements should be communicated with end users when negotiating ethical access to a user's data? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "The monetary value of that data"
        },
        {
          "letter": "B",
          "text": "An offer of money or other incentives to relinquish user's rights"
        },
        {
          "letter": "C",
          "text": "The intention behind a certain activity or request"
        },
        {
          "letter": "D",
          "text": "A request for consent to perform an action"
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "Sự đồng ý có hiểu biết (informed consent) đòi hỏi minh bạch mục đích thu thập/xử lý dữ liệu và xin phép rõ ràng từ người dùng — nguyên tắc cốt lõi của [GDPR Article 5](https://www.privacy-regulation.eu/en/article-5-principles-relating-to-processing-of-personal-data-GDPR.htm) và [PIPEDA](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/)."
    },
    {
      "id": 6,
      "orig_num": 6,
      "chapter": 1,
      "question": "What are the limitations of training and testing an AI model in a specific context?",
      "options": [
        {
          "letter": "A",
          "text": "Models may perform poorly when applied to different contexts"
        },
        {
          "letter": "B",
          "text": "Models require less computational power in limited contexts"
        },
        {
          "letter": "C",
          "text": "Models reduce training data requirements when context is specified"
        },
        {
          "letter": "D",
          "text": "Models automatically improve when tested in the same context"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Mô hình huấn luyện và kiểm thử trong một ngữ cảnh hẹp dễ bị suy giảm hiệu năng (domain shift / thiếu khả năng tổng quát hóa) khi áp dụng sang môi trường hoặc nhóm đối tượng khác — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 7,
      "orig_num": 7,
      "chapter": 1,
      "question": "What does the acronym RACI stand for?",
      "options": [
        {
          "letter": "A",
          "text": "Relatable, Agreeable, Commendable, Irascible"
        },
        {
          "letter": "B",
          "text": "Responsible, Accessible, Consulted, Improvised"
        },
        {
          "letter": "C",
          "text": "Redesignable, Accessible, Collected, Informative?"
        },
        {
          "letter": "D",
          "text": "Responsible, Accountable, Consulted, Informed"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ma trận RACI là chuẩn quản trị dự án và quản trị rủi ro đạo đức dùng để phân định vai trò: Người thực hiện (Responsible), Người chịu trách nhiệm cuối cùng (Accountable), Người được tham vấn (Consulted), Người được thông báo (Informed) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 8,
      "orig_num": 8,
      "chapter": 1,
      "question": "What are the essential steps involved in creating personas for user-centric marketing?",
      "options": [
        {
          "letter": "A",
          "text": "Define target audience, conduct research, build fictional personas based on insights, validate personas"
        },
        {
          "letter": "B",
          "text": "Identify privacy risks, analyze data, implement policies, conduct training"
        },
        {
          "letter": "C",
          "text": "Conduct surveys, run focus groups, implement findings, analyze results"
        },
        {
          "letter": "D",
          "text": "Develop marketing strategies, execute campaigns, evaluate outcomes, adjust tactics"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Quy trình chuẩn xây dựng chân dung người dùng (marketing personas) gồm: xác định đối tượng mục tiêu, nghiên cứu dữ liệu thực tế, xây dựng nhân vật đại diện từ dữ liệu và kiểm chứng lại — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 9,
      "orig_num": 9,
      "chapter": 1,
      "question": "Which of the following is a recommended security practice for machine learning datasets?",
      "options": [
        {
          "letter": "A",
          "text": "Ensure your team is full of different perspectives"
        },
        {
          "letter": "B",
          "text": "Enact a sound data governance structure"
        },
        {
          "letter": "C",
          "text": "Perform threat modeling with beneficial algorithms"
        },
        {
          "letter": "D",
          "text": "Create a chain of command"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Thiết lập cấu trúc quản trị dữ liệu (data governance) vững chắc giúp kiểm soát quyền truy cập, tính toàn vẹn và bảo mật tập dữ liệu huấn luyện ML — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 10,
      "orig_num": 10,
      "chapter": 1,
      "question": "You're training a model to classify whether or not a bridge is likely to collapse given several factors. You have a dataset of thousands of existing bridges and their attributes, where each bridge is labeled as having collapsed or not collapsed. Only a handful of bridges in the dataset are labeled as having collapsed—the rest are labeled as not collapsed. Given your goal of minimizing bridge collapse and the severe harm it can cause, which of the following metrics would be most useful for evaluating the model?",
      "options": [
        {
          "letter": "A",
          "text": "Accuracy"
        },
        {
          "letter": "B",
          "text": "Confusion matrix"
        },
        {
          "letter": "C",
          "text": "Precision"
        },
        {
          "letter": "D",
          "text": "Recall"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Khi dữ liệu mất cân bằng nặng và chi phí của âm tính giả (False Negative — bỏ sót cây cầu sắp sập) cực kỳ nghiêm trọng, **Recall** (TP / (TP + FN)) là chỉ số quan trọng nhất để đảm bảo phát hiện tối đa các trường hợp nguy hiểm — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 11,
      "orig_num": 11,
      "chapter": 1,
      "question": "Which of the following describes extrajudicial judgment?",
      "options": [
        {
          "letter": "A",
          "text": "A ruling or scoring made outside of a court."
        },
        {
          "letter": "B",
          "text": "Transferring defendants from one jurisdiction to another for trial."
        },
        {
          "letter": "C",
          "text": "Applying law from one jurisdiction within another."
        },
        {
          "letter": "D",
          "text": "Unusual interpretation of law outside of its typical meaning."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Phán quyết ngoài tòa án (*extrajudicial judgment*) là việc đánh giá, chấm điểm hoặc đưa ra quyết định ảnh hưởng quyền lợi công dân bên ngoài quy trình xét xử pháp lý (ví dụ: hệ thống chấm điểm tín dụng/xã hội bằng AI) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 12,
      "orig_num": 12,
      "chapter": 1,
      "question": "Differential privacy works by adding what to a dataset?",
      "options": [
        {
          "letter": "A",
          "text": "filters"
        },
        {
          "letter": "B",
          "text": "fairness scoring"
        },
        {
          "letter": "C",
          "text": "noise"
        },
        {
          "letter": "D",
          "text": "k-anonymity"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Quyền riêng tư vi sai (Differential Privacy) thêm nhiễu toán học có kiểm soát (*noise*) vào dữ liệu hoặc kết quả truy vấn nhằm che giấu đóng góp của từng cá nhân trong khi vẫn giữ giá trị thống kê tổng thể — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 13,
      "orig_num": 13,
      "chapter": 1,
      "question": "When it comes to protecting private data, which of the following could be the root cause of a problem?",
      "options": [
        {
          "letter": "A",
          "text": "The data was stored insecurely."
        },
        {
          "letter": "B",
          "text": "The data was leaked online."
        },
        {
          "letter": "C",
          "text": "The data was deleted from storage."
        },
        {
          "letter": "D",
          "text": "The data was broken."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Lưu trữ dữ liệu không an toàn là nguyên nhân gốc rễ (root cause), còn việc dữ liệu bị rò rỉ trực tuyến (B) là hệ quả/triệu chứng phát sinh từ nguyên nhân đó — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 14,
      "orig_num": 14,
      "chapter": 1,
      "question": "What is the role of interdisciplinary collaboration in tech ethics?",
      "options": [
        {
          "letter": "A",
          "text": "It's unnecessary complexity"
        },
        {
          "letter": "B",
          "text": "It brings diverse expertise to ethical challenges"
        },
        {
          "letter": "C",
          "text": "It slows down development processes"
        },
        {
          "letter": "D",
          "text": "It creates conflicting viewpoints only"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Hợp tác liên ngành kết nối chuyên gia kỹ thuật, pháp lý, xã hội học và đạo đức để giải quyết toàn diện các thách thức của công nghệ — [Berkman Klein Center — Principled AI](https://cyber.harvard.edu/publication/2020/principled-ai)."
    },
    {
      "id": 15,
      "orig_num": 15,
      "chapter": 1,
      "question": "Which of the following describes the technique of homomorphic encryption?",
      "options": [
        {
          "letter": "A",
          "text": "A method of swapping public and private keys between hosts."
        },
        {
          "letter": "B",
          "text": "A method of cryptography that hides data inside other data."
        },
        {
          "letter": "C",
          "text": "A method of performing operations on encrypted data."
        },
        {
          "letter": "D",
          "text": "A method of mitigating biased algorithms through enhanced secrecy."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Mã hóa đồng cấu (Homomorphic Encryption) cho phép thực hiện các phép toán trực tiếp trên dữ liệu đã mã hóa mà không cần giải mã trước, giúp bảo vệ quyền riêng tư khi tính toán — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 16,
      "orig_num": 16,
      "chapter": 1,
      "question": "What role does communication play in ethical leadership?",
      "options": [
        {
          "letter": "A",
          "text": "Preventing conflict resolution"
        },
        {
          "letter": "B",
          "text": "Encouraging silence during ethical issues"
        },
        {
          "letter": "C",
          "text": "Building trust and ethical alignment"
        },
        {
          "letter": "D",
          "text": "Reducing transparency in strategy"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Truyền thông minh bạch và nhất quán giúp lãnh đạo đạo đức xây dựng lòng tin và sự đồng thuận về giá trị trong toàn tổ chức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 17,
      "orig_num": 17,
      "chapter": 1,
      "question": "What can happen if users are excluded from AI impact discussions?",
      "options": [
        {
          "letter": "A",
          "text": "They contribute less"
        },
        {
          "letter": "B",
          "text": "Systems may not reflect public values"
        },
        {
          "letter": "C",
          "text": "Faster deployment"
        },
        {
          "letter": "D",
          "text": "Lower training costs"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Loại trừ người dùng và công chúng khỏi quá trình thảo luận dẫn đến hệ thống AI xa rời giá trị xã hội và lợi ích thực tế của nhóm chịu tác động — [Montreal Declaration for Responsible AI](https://montrealdeclaration-responsibleai.com/about/)."
    },
    {
      "id": 18,
      "orig_num": 18,
      "chapter": 1,
      "question": "Which approach promotes inclusive communication?",
      "options": [
        {
          "letter": "A",
          "text": "Using a single communication channel"
        },
        {
          "letter": "B",
          "text": "Considering diverse cultural and accessibility needs"
        },
        {
          "letter": "C",
          "text": "Focusing only on majority perspectives"
        },
        {
          "letter": "D",
          "text": "Standardizing all messages"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Truyền thông bao trùm (inclusive communication) đòi hỏi cân nhắc sự đa dạng văn hóa, ngôn ngữ và nhu cầu tiếp cận (accessibility) của mọi nhóm đối tượng — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 19,
      "orig_num": 19,
      "chapter": 1,
      "question": "Which of the following are important qualities of a press release? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "It's in a digital format"
        },
        {
          "letter": "B",
          "text": "It's non-interactive"
        },
        {
          "letter": "C",
          "text": "It's delivered on a single platform"
        },
        {
          "letter": "D",
          "text": "It's concise"
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Theo giáo trình truyền thông khủng hoảng của [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/), thông cáo báo chí (press release) là kênh truyền thông một chiều (*non-interactive*) và phải ngắn gọn, súc tích (*concise*)."
    },
    {
      "id": 20,
      "orig_num": 20,
      "chapter": 1,
      "question": "What is a challenge of explainability in complex AI systems?",
      "options": [
        {
          "letter": "A",
          "text": "It makes models faster"
        },
        {
          "letter": "B",
          "text": "Users don't care about explanations"
        },
        {
          "letter": "C",
          "text": "Black-box algorithms are hard to interpret"
        },
        {
          "letter": "D",
          "text": "It improves transparency instantly"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Các thuật toán phức tạp (như mạng nơ-ron sâu) hoạt động như \"hộp đen\" (black-box), khiến việc diễn giải lý do đằng sau từng quyết định rất khó khăn — [Berkman Klein Center — Principled AI](https://cyber.harvard.edu/publication/2020/principled-ai)."
    },
    {
      "id": 21,
      "orig_num": 21,
      "chapter": 1,
      "question": "How can sentiment analysis be useful in social media communication? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "It can shape the content and delivery of the message based on users' perceptions of the organization or technology."
        },
        {
          "letter": "B",
          "text": "It can classify customers as loyal or disloyal, helping you target customers differently in your communications."
        },
        {
          "letter": "C",
          "text": "It can determine which users have the largest influence on your reputation, and therefore which users you should communicate with."
        },
        {
          "letter": "D",
          "text": "It can determine how to construct a message that influences users to be more positive about the organization or technology."
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Phân tích cảm xúc (sentiment analysis) đo lường thái độ/nhận thức của công chúng trên mạng xã hội để điều chỉnh nội dung và cách truyền đạt thông điệp phù hợp — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/).\nLưu ý: Theo đề gốc [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/risk-management/quiz-coursera-quiz-coursera-quiz-coursera/15239745), đây là câu hỏi chọn **1** đáp án đúng là **A**. Nếu hệ thống thi yêu cầu bắt buộc chọn 2 đáp án, chọn thêm **D. It can determine how to construct a message that influences users to be more positive about the organization or technology.**"
    },
    {
      "id": 22,
      "orig_num": 22,
      "chapter": 1,
      "question": "Which of the following are useful strategies for communicating ethical risks to the organization? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Communicate information through a single voice"
        },
        {
          "letter": "B",
          "text": "Disseminate information in multiple formats"
        },
        {
          "letter": "C",
          "text": "Communicate information in real time"
        },
        {
          "letter": "D",
          "text": "Provide information only when solicited"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Khi truyền đạt rủi ro đạo đức trong nội bộ tổ chức, cần truyền thông kịp thời theo thời gian thực (*in real time*) và phân phối dưới nhiều định dạng (*multiple formats*) để các nhóm liên quan dễ tiếp cận — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 23,
      "orig_num": 23,
      "chapter": 1,
      "question": "What is the purpose of a holding statement in crisis and media communications?",
      "options": [
        {
          "letter": "A",
          "text": "To order the business to temporarily halt certain operations"
        },
        {
          "letter": "B",
          "text": "To retain the services of specific media outlets"
        },
        {
          "letter": "C",
          "text": "To pre-write communications before they are needed"
        },
        {
          "letter": "D",
          "text": "To prevent personnel from communicating prematurely"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thông cáo chờ (*holding statement*) là mẫu thông điệp được soạn sẵn trước khi khủng hoảng xảy ra để tổ chức có thể phản hồi nhanh chóng, chính xác ngay khi có sự cố — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 24,
      "orig_num": 24,
      "chapter": 1,
      "question": "Which of the following communication tactics help uphold transparency and explainability from the customer perspective? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Providing prompt responses to customer questions about the decisions made by data-driven systems."
        },
        {
          "letter": "B",
          "text": "Providing information about data-driven systems in simple, easy-to-understand terms."
        },
        {
          "letter": "C",
          "text": "Providing in-depth white papers on the algorithms that underlie data-driven systems."
        },
        {
          "letter": "D",
          "text": "Providing guidelines for how customers can keep their private data secure when using data-driven systems."
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Minh bạch hướng tới khách hàng yêu cầu giải thích bằng ngôn ngữ đơn giản, dễ hiểu (không dùng tài liệu kỹ thuật quá chuyên sâu như white paper) và phản hồi kịp thời thắc mắc về quyết định của hệ thống — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/) và [GDPR Article 5](https://www.dataprotection.ie/en/individuals/data-protection-basics/principles-data-protection)."
    },
    {
      "id": 25,
      "orig_num": 25,
      "chapter": 1,
      "question": "What role does social media play in promoting products and building brand reputation?",
      "options": [
        {
          "letter": "A",
          "text": "Facilitates direct engagement with consumers"
        },
        {
          "letter": "B",
          "text": "Guarantees higher sales numbers"
        },
        {
          "letter": "C",
          "text": "Eliminates the need for customer feedback"
        },
        {
          "letter": "D",
          "text": "Focuses solely on aesthetic appeal"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Mạng xã hội tạo kênh tương tác trực tiếp hai chiều giữa tổ chức và người tiêu dùng, giúp lắng nghe phản hồi và xây dựng uy tín thương hiệu — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 26,
      "orig_num": 26,
      "chapter": 1,
      "question": "Why are deep learning and machine learning called narrow? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Narrow can only perform the specific tasks it was designed to do."
        },
        {
          "letter": "B",
          "text": "Narrow AI can't handle situations that its training data didn't prepare it for."
        },
        {
          "letter": "C",
          "text": "Narrow AI is dependent on hand-coding of its algorithms."
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "AI hẹp (Narrow AI) chỉ giải quyết được tác vụ cụ thể mà nó được thiết kế và không thể xử lý các tình huống nằm ngoài phạm vi dữ liệu huấn luyện (còn ML/DL học từ dữ liệu chứ không phụ thuộc vào lập trình luật thủ công như đáp án C) — [CertNexus CEET](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l-1/20647078/)."
    },
    {
      "id": 27,
      "orig_num": 27,
      "chapter": 1,
      "question": "The optimistic view of general AI could be accurately summarized as AI as a ____",
      "options": [
        {
          "letter": "A",
          "text": "utility"
        },
        {
          "letter": "B",
          "text": "peace-keeping tool"
        },
        {
          "letter": "C",
          "text": "human right"
        },
        {
          "letter": "D",
          "text": "weapon"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Quan điểm lạc quan xem Trí tuệ nhân tạo tổng quát (AGI) như một tiện ích công cộng (*utility*, tương tự điện hay internet) mang lại lợi ích rộng khắp cho xã hội — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 28,
      "orig_num": 28,
      "chapter": 1,
      "question": "Which of the following are examples of how AI can limit human autonomy? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Weapon systems can limit human autonomy as humans may not have decision-making capability or understand the decision making."
        },
        {
          "letter": "B",
          "text": "AI systems might impact certain vulnerable groups such as the elderly and children differently than the rest of the population, which could limit those groups' autonomy."
        },
        {
          "letter": "C",
          "text": "AI systems can assist individuals with automated, repetitive, or dangerous tasks."
        },
        {
          "letter": "D",
          "text": "AI systems can perform tasks that humans cannot, such as processing millions of data records in a matter of seconds."
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Quyền tự chủ con người (human autonomy) bị đe dọa khi hệ thống tự hành (như vũ khí tự động) tước bỏ quyền quyết định của con người hoặc tác động bất cân xứng tới nhóm dễ bị tổn thương (trẻ em, người cao tuổi) — [Berkman Klein Center — Principled AI](https://cyber.harvard.edu/publication/2020/principled-ai) và [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 29,
      "orig_num": 29,
      "chapter": 1,
      "question": "For a model to clean, parse, and self-train it's own dataset while remaining impartial, the model needs",
      "options": [
        {
          "letter": "A",
          "text": "more powerful computing algorithms to auto-scrub data"
        },
        {
          "letter": "B",
          "text": "a list of bias and domain tests to run and adjust for"
        },
        {
          "letter": "C",
          "text": "10x the amount of data"
        },
        {
          "letter": "D",
          "text": "a test for recency bias"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Để tự làm sạch và tự huấn luyện mà vẫn giữ tính công bằng, mô hình cần bộ kiểm thử thiên lệch (bias tests) và kiểm thử miền nghiệp vụ (domain tests) để liên tục hiệu chỉnh — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 30,
      "orig_num": 30,
      "chapter": 1,
      "question": "Which of the following best distinguishes between responsibility, accountability, and liability?",
      "options": [
        {
          "letter": "A",
          "text": "Responsibility is the duty to complete a task, accountability is ownership of outcomes, and liability is legal obligation for any potential damages"
        },
        {
          "letter": "B",
          "text": "Responsibility is managing outcomes, accountability involves delegating tasks, and liability is financial responsibility"
        },
        {
          "letter": "C",
          "text": "Responsibility and accountability are synonymous, while liability is the duty to perform tasks"
        },
        {
          "letter": "D",
          "text": "Liability and accountability are the same, whereas responsibility is irrelevant in business"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Định nghĩa chuẩn trong quản trị đạo đức công nghệ: *Responsibility* là nghĩa vụ thực hiện nhiệm vụ, *Accountability* là trách nhiệm giải trình đối với kết quả, còn *Liability* là trách nhiệm pháp lý bồi thường thiệt hại — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 31,
      "orig_num": 31,
      "chapter": 1,
      "question": "Which of the following, by itself, qualifies as personally identifiable information (PII)? (Select three)",
      "options": [
        {
          "letter": "A",
          "text": "System events added to a log"
        },
        {
          "letter": "B",
          "text": "A user's home address"
        },
        {
          "letter": "C",
          "text": "Temperature readings for an office building"
        },
        {
          "letter": "D",
          "text": "A user's customer ID in an online ordering system"
        }
      ],
      "correct": [
        "A",
        "B",
        "D"
      ],
      "explanation": "Định nghĩa PII trực tiếp theo chuẩn bảo vệ dữ liệu và đề chuẩn [CertNexus CEET](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l-1/20647078/).\nLưu ý quan trọng: Trong đề gốc [CertNexus CEET](https://www.docsity.com/en/docs/ite302c-exam-20242025-with-100percent-accurate-solutions/11689030/), đây là câu hỏi **chọn 1 đáp án** — ghi chú `(Select three)` trong tệp `ITE302c.txt` là lỗi biên tập. Chỉ có địa chỉ nhà riêng (`B`) tự bản thân nó là PII trực tiếp; `A` (log hệ thống) và `C` (nhiệt độ tòa nhà) hoàn toàn không phải PII; `D` (mã khách hàng) chỉ là định danh gián tiếp/giả danh khi kết hợp với dữ liệu khác."
    },
    {
      "id": 32,
      "orig_num": 32,
      "chapter": 1,
      "question": "Which of the following are actions that can help combat implicit bias? (Select three)",
      "options": [
        {
          "letter": "A",
          "text": "Obtaining your information from the same one or two media sources that your family and friends access."
        },
        {
          "letter": "B",
          "text": "Cultivating awareness of your own biases."
        },
        {
          "letter": "C",
          "text": "Interacting with diverse groups of people."
        },
        {
          "letter": "D",
          "text": "Exposing yourself to “counter-stereotypical” examples."
        }
      ],
      "correct": [
        "B",
        "C",
        "D"
      ],
      "explanation": "Ba biện pháp khoa học đã được chứng minh giúp giảm thiên kiến ẩn (implicit bias) là tự nhận thức thiên kiến của bản thân, tiếp xúc với các nhóm đa dạng và tiếp cận các hình mẫu phá vỡ định kiến (*counter-stereotypical examples*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 33,
      "orig_num": 33,
      "chapter": 1,
      "question": "Model inputs of address with \"City + State\" as separate inputs from a dataset would violate which accuracy guideline?",
      "options": [
        {
          "letter": "A",
          "text": "Domain expertise"
        },
        {
          "letter": "B",
          "text": "No correlating data"
        },
        {
          "letter": "C",
          "text": "First principles"
        },
        {
          "letter": "D",
          "text": "Objective summarization"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Thành phố (City) và Bang (State) có tương quan chặt chẽ với nhau (đa cộng tuyến / correlated features); đưa cả hai làm biến đầu vào tách biệt mà không xử lý sẽ vi phạm nguyên tắc *No correlating data* — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 34,
      "orig_num": 34,
      "chapter": 1,
      "question": "Which type of bias causes people to trust an automated decision-making system (ADS) over a human's decision?",
      "options": [
        {
          "letter": "A",
          "text": "Implicit bias"
        },
        {
          "letter": "B",
          "text": "Automation bias"
        },
        {
          "letter": "C",
          "text": "Complacency bias"
        },
        {
          "letter": "D",
          "text": "Confirmation bias"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Thiên lệch tự động hóa (*Automation bias*) là xu hướng con người tin tưởng quá mức vào kết quả của hệ thống tự động hơn là phán đoán của con người — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 35,
      "orig_num": 35,
      "chapter": 1,
      "question": "A predictive model's false negative result can be defined as",
      "options": [
        {
          "letter": "A",
          "text": "the predicted result was positive, and the actual result was positive"
        },
        {
          "letter": "B",
          "text": "the predicted result was negative, and the actual result was negative"
        },
        {
          "letter": "C",
          "text": "the predicted result was positive, and the actual result was negative"
        },
        {
          "letter": "D",
          "text": "the predicted result was negative, and the actual result was positive"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Định nghĩa chuẩn trong ma trận nhầm lẫn (Confusion Matrix): Âm tính giả (False Negative) xảy ra khi mô hình dự đoán âm tính nhưng thực tế lại là dương tính — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/ki-3-ai-ite303c-exam-questions-and-answers-with-verified-solutions-2025/14507077/)."
    },
    {
      "id": 36,
      "orig_num": 36,
      "chapter": 1,
      "question": "How can confirmation bias impact us socially? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "It can lead to a diverse set of friends."
        },
        {
          "letter": "B",
          "text": "It can prevent us from being social with other people."
        },
        {
          "letter": "C",
          "text": "It can impede socio-political cooperation."
        },
        {
          "letter": "D",
          "text": "It can lead to groupthink, which can in turn halt forward progress."
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "Thiên kiến xác nhận (confirmation bias) khiến các nhóm chỉ tiếp nhận thông tin củng cố niềm tin sẵn có, gây tư duy nhóm (*groupthink*), kìm hãm tiến bộ và cản trở hợp tác xã hội–chính trị — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 37,
      "orig_num": 37,
      "chapter": 1,
      "question": "Which emerging technology area requires the most immediate ethical attention?",
      "options": [
        {
          "letter": "A",
          "text": "All emerging technologies require ethical consideration"
        },
        {
          "letter": "B",
          "text": "Only artificial intelligence"
        },
        {
          "letter": "C",
          "text": "Only biotechnology"
        },
        {
          "letter": "D",
          "text": "Only robotics"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Mọi công nghệ mới nổi (AI, công nghệ sinh học, robot, IoT...) đều tiềm ẩn tác động xã hội sâu rộng và cần được xem xét đạo đức ngay từ đầu — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 38,
      "orig_num": 38,
      "chapter": 1,
      "question": "In a complex learning function, we will understand the ____ but not the ____",
      "options": [
        {
          "letter": "A",
          "text": "causal link, correlation"
        },
        {
          "letter": "B",
          "text": "algorithm, cause and effect"
        },
        {
          "letter": "C",
          "text": "inputs/outputs, algorithm"
        },
        {
          "letter": "D",
          "text": "input data, output data"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Với các hàm học phức tạp (như deep learning / black-box), ta quan sát được dữ liệu đầu vào và kết quả đầu ra (*inputs/outputs*), nhưng không thể diễn giải tường minh thuật toán/quy tắc nội tại (*algorithm*) tạo ra dự đoán đó — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207).\nhoặc trong một số phiên bản câu hỏi gốc: hiểu đầu vào/đầu ra nhưng không hiểu thuật toán/cơ chế bên trong hộp đen"
    },
    {
      "id": 39,
      "orig_num": 39,
      "chapter": 1,
      "question": "What is the ultimate goal of ethics in emerging technology?",
      "options": [
        {
          "letter": "A",
          "text": "Slow down technological progress"
        },
        {
          "letter": "B",
          "text": "Ensure technology serves humanity's best interests"
        },
        {
          "letter": "C",
          "text": "Increase regulatory compliance costs"
        },
        {
          "letter": "D",
          "text": "Make development more complex"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Mục tiêu tối thượng của đạo đức công nghệ mới nổi là đảm bảo công nghệ phục vụ lợi ích tốt nhất và phúc lợi của nhân loại — [Montreal Declaration for Responsible AI](https://montrealdeclaration-responsibleai.com/) và [OECD AI Principles](https://academy.evalcommunity.com/oecd-ai-principles/)."
    },
    {
      "id": 40,
      "orig_num": 40,
      "chapter": 1,
      "question": "\"Companies have an obligation to their shareholders\" is part of a view that sees artificial intelligence as",
      "options": [
        {
          "letter": "A",
          "text": "an overall good for humanity, no matter the consequences"
        },
        {
          "letter": "B",
          "text": "just another tool that accelerates research, like online advertising"
        },
        {
          "letter": "C",
          "text": "a gimmick for enterprises, unless general intelligence is achieved"
        },
        {
          "letter": "D",
          "text": "a harmful tool that will bring about the end of capitalism"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Quan điểm đặt nghĩa vụ tối đa hóa lợi nhuận cho cổ đông lên hàng đầu coi AI đơn thuần là một công cụ thương mại giúp tăng tốc nghiên cứu và kinh doanh tương tự quảng cáo trực tuyến — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 41,
      "orig_num": 41,
      "chapter": 1,
      "question": "What is the impact of biased algorithms on decision-making?",
      "options": [
        {
          "letter": "A",
          "text": "They can lead to unfair and discriminatory outcomes"
        },
        {
          "letter": "B",
          "text": "They enhance the precision and accuracy of decisions"
        },
        {
          "letter": "C",
          "text": "They ensure all stakeholders are considered equally"
        },
        {
          "letter": "D",
          "text": "They guarantee privacy and security in all data processes"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thuật toán thiên lệch tái tạo và khuếch đại định kiến lịch sử, dẫn đến kết quả bất công và phân biệt đối xử — [Berkman Klein Center — Principled AI](https://cyber.harvard.edu/publication/2020/principled-ai)."
    },
    {
      "id": 42,
      "orig_num": 42,
      "chapter": 1,
      "question": "What is one of the recommendations for governments? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Promote human values."
        },
        {
          "letter": "B",
          "text": "Promote transparency in AI."
        },
        {
          "letter": "C",
          "text": "Promote international cooperation."
        },
        {
          "letter": "D",
          "text": "Promote collaboration."
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Khuyến nghị số 5 trong 5 khuyến nghị chính sách cho chính phủ của OECD AI Principles là *\"Strengthen International Cooperation for Trustworthy AI\"* — [OECD AI Principles](https://academy.evalcommunity.com/oecd-ai-principles/).\nLưu ý: Trong đề gốc [CertNexus CEET](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l/20628950/) dựa trên 5 khuyến nghị chính sách cho chính phủ của [OECD AI Principles](https://academy.evalcommunity.com/oecd-ai-principles/), đây là câu chọn **1** đáp án đúng là **C. Promote international cooperation**. Nếu hệ thống bắt buộc chọn 2, chọn thêm **B. Promote transparency in AI.**"
    },
    {
      "id": 43,
      "orig_num": 43,
      "chapter": 1,
      "question": "Which of the following ethical domains does the IEEE 7000 series explore? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Emulated empathy"
        },
        {
          "letter": "B",
          "text": "Machine-readable privacy terms"
        },
        {
          "letter": "C",
          "text": "Fair competition"
        },
        {
          "letter": "D",
          "text": "Personnel safety"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Bộ tiêu chuẩn IEEE 7000 bao gồm chính xác **IEEE 7014** (*Ethical Considerations in Emulated Empathy in Autonomous and Intelligent Systems*) và **IEEE 7012** (*Machine Readable Privacy Terms*) — [IEEE Standards Association](https://standards.ieee.org/sitemap/)."
    },
    {
      "id": 44,
      "orig_num": 44,
      "chapter": 1,
      "question": "A model that equalizes the number of mistakes it makes for each subgroup to reduce harm is deciding on",
      "options": [
        {
          "letter": "A",
          "text": "equality of true outcomes"
        },
        {
          "letter": "B",
          "text": "equality of false negatives"
        },
        {
          "letter": "C",
          "text": "equality of training data"
        },
        {
          "letter": "D",
          "text": "equality of prediction bias"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Cân bằng số lỗi (đặc biệt là lỗi bỏ sót gây hại — *false negatives*) giữa các nhóm con nhằm giảm thiểu tác hại bất cân xứng là tiêu chuẩn *equality of false negatives* — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 45,
      "orig_num": 45,
      "chapter": 1,
      "question": "Your business handles the personal data of California residents. Which of the following regulations would enable a resident to request that their data be deleted from your company's files?",
      "options": [
        {
          "letter": "A",
          "text": "PCI DSS"
        },
        {
          "letter": "B",
          "text": "OECD Privacy Guidelines"
        },
        {
          "letter": "C",
          "text": "COPPA"
        },
        {
          "letter": "D",
          "text": "CCPA"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Đạo luật Quyền riêng tư Người tiêu dùng California (CCPA) trao cho cư dân California quyền yêu cầu doanh nghiệp xóa thông tin cá nhân (*Right to delete*) — [California Office of the Attorney General — CCPA](https://oag.ca.gov/privacy/ccpa)."
    },
    {
      "id": 46,
      "orig_num": 46,
      "chapter": 1,
      "question": "Which international standard provides guidelines for AI governance?",
      "options": [
        {
          "letter": "A",
          "text": "ISO 27001"
        },
        {
          "letter": "B",
          "text": "IEEE Standards"
        },
        {
          "letter": "C",
          "text": "ISO/IEC 42001"
        },
        {
          "letter": "D",
          "text": "HIPAA"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**ISO/IEC 42001:2023** là tiêu chuẩn quốc tế đầu tiên quy định Hệ thống Quản lý Trí tuệ Nhân tạo (AIMS) và khung quản trị AI — [ISO/IEC 42001 Overview](https://amtivo.com/ie/iso-certification/iso-42001/)."
    },
    {
      "id": 47,
      "orig_num": 47,
      "chapter": 1,
      "question": "If you are attempting to build a new framework for the research and development (R&D) of AI, which of the following frameworks might you look at first for its emphasis in this area?",
      "options": [
        {
          "letter": "A",
          "text": "The Beijing AI Principles"
        },
        {
          "letter": "B",
          "text": "The American Medical Association's definition of artificial intelligence"
        },
        {
          "letter": "C",
          "text": "The G20 AI Principles"
        },
        {
          "letter": "D",
          "text": "The Montreal Declaration for a Responsible Development of Artificial Intelligence"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "*Beijing AI Principles* (BAAI, 2019) chia trực tiếp cấu trúc thành 3 trụ cột rõ ràng, trong đó trụ cột đầu tiên nhấn mạnh chi tiết vào **Research and Development (R&D)** của AI — [Beijing AI Principles](https://ai-ethics-and-governance.institute/beijing-artificial-intelligence-principles/) và [CertNexus CEET](https://www.studocu.vn/vn/document/dai-hoc-fpt-ha-noi/ethics-in-it/ite302c-exam-preparation-guide-for-pearson-vue-certification/157748031)."
    },
    {
      "id": 48,
      "orig_num": 48,
      "chapter": 1,
      "question": "Why is the question of robot rights and emancipation one that isn't as important as addressing issues of bias, privacy, transparency, and other principles discussed in the various ethical frameworks?",
      "options": [
        {
          "letter": "A",
          "text": "These rights necessitate that robots become sentient entities, which is currently not feasible."
        },
        {
          "letter": "B",
          "text": "Humans are anthropocentric and don’t want to extend rights to other sentient entities."
        },
        {
          "letter": "C",
          "text": "There is no legal precedent for granting rights to entities that are not humans."
        },
        {
          "letter": "D",
          "text": "Robots are mechanical instruments and therefore don’t deserve to have rights."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Quyền của robot đòi hỏi robot phải có tri giác/ý thức (*sentient entities*), điều hiện chưa khả thi về mặt công nghệ, nên các vấn đề cấp bách trước mắt là thiên lệch, quyền riêng tư và minh bạch — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 49,
      "orig_num": 49,
      "chapter": 1,
      "question": "Which of the following software development principles is essential in the real-world deployment of AI-enabled software applications in critical scenarios like self-driving cars?",
      "options": [
        {
          "letter": "A",
          "text": "Robustness to adversarial examples"
        },
        {
          "letter": "B",
          "text": "Architectural design analysis"
        },
        {
          "letter": "C",
          "text": "Continuous integration and deployment of patch updates"
        },
        {
          "letter": "D",
          "text": "Version control of the AI models deployed"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong các hệ thống an toàn trọng yếu như xe tự lái, khả năng chống chịu trước các mẫu đối nghịch (*adversarial examples* — ví dụ biển báo bị dán nhiễu đánh lừa thị giác máy tính) là yêu cầu sống còn — [CertNexus CEET](https://www.studocu.vn/vn/document/dai-hoc-fpt-ha-noi/ethics-in-it/ite302c-exam-preparation-guide-for-pearson-vue-certification/157748031)."
    },
    {
      "id": 50,
      "orig_num": 50,
      "chapter": 1,
      "question": "What does the GDPR primarily regulate?",
      "options": [
        {
          "letter": "A",
          "text": "Artificial intelligence development"
        },
        {
          "letter": "B",
          "text": "Data protection and privacy"
        },
        {
          "letter": "C",
          "text": "Software quality assurance"
        },
        {
          "letter": "D",
          "text": "Network security protocols"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Quy định Chung về Bảo vệ Dữ liệu (GDPR — EU 2016/679) điều chỉnh việc bảo vệ dữ liệu cá nhân và quyền riêng tư của công dân trong Liên minh Châu Âu — [European Commission — GDPR Principles](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en)."
    },
    {
      "id": 51,
      "orig_num": 51,
      "chapter": 1,
      "question": "How can a leader promote ethical behavior across an organization?",
      "options": [
        {
          "letter": "A",
          "text": "By making decisions in isolation"
        },
        {
          "letter": "B",
          "text": "By enforcing silence on ethical issues"
        },
        {
          "letter": "C",
          "text": "By modeling ethical behavior and encouraging open dialogue"
        },
        {
          "letter": "D",
          "text": "By limiting diversity in teams"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Lãnh đạo làm gương (*modeling ethical behavior*) và khuyến khích đối thoại cởi mở là nền tảng xây dựng văn hóa đạo đức tổ chức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 52,
      "orig_num": 52,
      "chapter": 1,
      "question": "Which of the following might be a risk of not having an ethical organizational culture?",
      "options": [
        {
          "letter": "A",
          "text": "Employees might be less interested in their careers."
        },
        {
          "letter": "B",
          "text": "Employees might face cognitive dissonance."
        },
        {
          "letter": "C",
          "text": "Employees will experience a faster approval process to get a product launched."
        },
        {
          "letter": "D",
          "text": "Employees are more likely to express their opinions about the company."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Thiếu văn hóa đạo đức khiến nhân viên gặp xung đột giữa giá trị cá nhân và yêu cầu công việc, dẫn đến bất hòa nhận thức (*cognitive dissonance*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 53,
      "orig_num": 53,
      "chapter": 1,
      "question": "How can an organization promote an ethical culture from the top down?",
      "options": [
        {
          "letter": "A",
          "text": "Leadership actively models ethical behavior"
        },
        {
          "letter": "B",
          "text": "Emphasizing profit margins over ethical considerations"
        },
        {
          "letter": "C",
          "text": "Ignoring unethical behavior if it increases efficiency"
        },
        {
          "letter": "D",
          "text": "Relying solely on external audit reports"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thúc đẩy văn hóa đạo đức từ trên xuống (*top-down*) bắt đầu bằng việc ban lãnh đạo chủ động làm gương hành vi đạo đức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 54,
      "orig_num": 54,
      "chapter": 1,
      "question": "Which of the following is a problematic reason to pilot a code of ethics prior to widespread deployment?",
      "options": [
        {
          "letter": "A",
          "text": "The pilot phase helps to identify gaps in the current code of ethics."
        },
        {
          "letter": "B",
          "text": "The pilot phase helps to develop awareness and buy-in from the relevant stakeholders in the organization."
        },
        {
          "letter": "C",
          "text": "The pilot phase demonstrates the seriousness of the organization with respect to its ethical responsibilities."
        },
        {
          "letter": "D",
          "text": "The pilot phase helps to stress test a code of ethics in a real-world situation."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Triển khai thí điểm (pilot) chỉ để \"trình diễn/chứng tỏ sự nghiêm túc\" ra bên ngoài mang tính hình thức (*ethics washing*). Các lý do đúng đắn của giai đoạn pilot là phát hiện lỗ hổng (A), tạo đồng thuận nội bộ (B) và kiểm thử thực tế (D) — [CertNexus CEET](https://www.scribd.com/document/850611506/ITE302c-Source)."
    },
    {
      "id": 55,
      "orig_num": 55,
      "chapter": 1,
      "question": "Why is fair competition an important ethical consideration for data-driven technology businesses?",
      "options": [
        {
          "letter": "A",
          "text": "Fair competition prevents predatory pricing."
        },
        {
          "letter": "B",
          "text": "Fair competition builds user trust in technology as a whole."
        },
        {
          "letter": "C",
          "text": "Fair competition provides products choice to users."
        },
        {
          "letter": "D",
          "text": "Fair competition provides service choice to users."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong chương trình [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/), cạnh tranh công bằng trong hệ sinh thái công nghệ dữ liệu giúp ngăn độc quyền và củng cố niềm tin của người dùng vào công nghệ nói chung."
    },
    {
      "id": 56,
      "orig_num": 56,
      "chapter": 1,
      "question": "What is one outcome of building an ethical culture within an organization?",
      "options": [
        {
          "letter": "A",
          "text": "Reduced compliance with regulation"
        },
        {
          "letter": "B",
          "text": "Higher trust among stakeholders"
        },
        {
          "letter": "C",
          "text": "Slower development processes"
        },
        {
          "letter": "D",
          "text": "More hierarchical power structure"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Văn hóa đạo đức vững mạnh tạo dựng lòng tin cao hơn từ khách hàng, nhân viên, đối tác và cơ quan quản lý — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 57,
      "orig_num": 57,
      "chapter": 1,
      "question": "What makes ethical leadership crucial in the data-driven age?",
      "options": [
        {
          "letter": "A",
          "text": "It focuses solely on profit"
        },
        {
          "letter": "B",
          "text": "It empowers ethical culture and trust"
        },
        {
          "letter": "C",
          "text": "It allows ignoring stakeholders"
        },
        {
          "letter": "D",
          "text": "It prevents communication"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Lãnh đạo đạo đức định hướng văn hóa tổ chức và củng cố niềm tin khi ra quyết định với dữ liệu và AI — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 58,
      "orig_num": 58,
      "chapter": 1,
      "question": "Which expression best characterizes what a company or organizational culture is?",
      "options": [
        {
          "letter": "A",
          "text": "\"This is how we want this done.\""
        },
        {
          "letter": "B",
          "text": "\"This is how things are done around here.\""
        },
        {
          "letter": "C",
          "text": "\"It is what it is.\""
        },
        {
          "letter": "D",
          "text": "\"This is what we're told to do.\""
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Định nghĩa kinh điển về văn hóa tổ chức (Deal & Kennedy; trích lại trong giáo trình [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)): *\"The way we do things around here.\"*"
    },
    {
      "id": 59,
      "orig_num": 59,
      "chapter": 1,
      "question": "What is the most effective way to measure ethical implementation success?",
      "options": [
        {
          "letter": "A",
          "text": "Financial metrics only"
        },
        {
          "letter": "B",
          "text": "Combination of stakeholder feedback, incident tracking, and outcome assessment"
        },
        {
          "letter": "C",
          "text": "Legal compliance scores only"
        },
        {
          "letter": "D",
          "text": "Technical performance metrics only"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Đánh giá triển khai đạo đức hiệu quả phải kết hợp phản hồi các bên liên quan, theo dõi sự cố đạo đức và đánh giá tác động thực tế — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 60,
      "orig_num": 60,
      "chapter": 1,
      "question": "How can fair competition in data-driven technologies foster innovation and trust?",
      "options": [
        {
          "letter": "A",
          "text": "By encouraging diverse ideas and approaches"
        },
        {
          "letter": "B",
          "text": "By limiting access to new technologies"
        },
        {
          "letter": "C",
          "text": "By enforcing uniformity in data processing methods"
        },
        {
          "letter": "D",
          "text": "By prioritizing profit over ethical standards"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Cạnh tranh công bằng khuyến khích nhiều ý tưởng và cách tiếp cận đa dạng, tránh độc quyền dữ liệu — [Beijing AI Principles](https://ai-ethics-and-governance.institute/beijing-artificial-intelligence-principles/) và [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 61,
      "orig_num": 61,
      "chapter": 1,
      "question": "Which type of bias occurs when training data is not representative of the population?",
      "options": [
        {
          "letter": "A",
          "text": "Confirmation bias"
        },
        {
          "letter": "B",
          "text": "Selection bias"
        },
        {
          "letter": "C",
          "text": "Anchoring bias"
        },
        {
          "letter": "D",
          "text": "Availability bias"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Thiên lệch chọn mẫu (*Selection bias*) xảy ra khi tập dữ liệu huấn luyện không phản ánh đúng phân bố thực tế của tổng thể dân số — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 62,
      "orig_num": 62,
      "chapter": 1,
      "question": "Why is stakeholder communication vital in managing ethical risk?",
      "options": [
        {
          "letter": "A",
          "text": "To improve company branding only"
        },
        {
          "letter": "B",
          "text": "To ensure stakeholder expectations and values are understood"
        },
        {
          "letter": "C",
          "text": "To avoid legal responsibilities"
        },
        {
          "letter": "D",
          "text": "To control product pricing strategies"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Giao tiếp với các bên liên quan giúp tổ chức thấu hiểu kỳ vọng và giá trị của họ để nhận diện và giảm thiểu rủi ro đạo đức phù hợp — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 63,
      "orig_num": 63,
      "chapter": 1,
      "question": "Which of the following best describes capability caution as referenced in the Asilomar AI Principles?",
      "options": [
        {
          "letter": "A",
          "text": "If there is no understanding of the internal mechanisms of AI, then AI development should be halted"
        },
        {
          "letter": "B",
          "text": "Given a lack of consensus, we should avoid strong assumptionis regarding upper limits on future AI capabilities."
        },
        {
          "letter": "C",
          "text": "Should there be a greater reliance on AI, measures should be taken to ensure that humans are still capable of finding work."
        },
        {
          "letter": "D",
          "text": "We should keep limits on what artificial general intelligence (AGI) is capable of"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trích nguyên văn Nguyên tắc số 19 (*Capability Caution*): *\"There being no consensus, we should avoid strong assumptions regarding upper limits on future AI capabilities.\"* — [Asilomar AI Principles — Future of Life Institute](https://futureoflife.org/open-letter/ai-principles/)."
    },
    {
      "id": 64,
      "orig_num": 64,
      "chapter": 1,
      "question": "Which of the following is a notable aspect of the Personal Information Protection and Electronic Documents Act (PIPEDA) when compared to similar laws and regulations?",
      "options": [
        {
          "letter": "A",
          "text": "Its exclusive focus on a single domain rather than a breadth of domains"
        },
        {
          "letter": "B",
          "text": "The early date of its inauguration"
        },
        {
          "letter": "C",
          "text": "Its nationwide scope and specific national focus"
        },
        {
          "letter": "D",
          "text": "A stipulation to continue providing service even if data usage is denied"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Đạo luật PIPEDA của Canada nổi bật nhờ phạm vi áp dụng toàn quốc (liên bang) cho hoạt động thương mại khu vực tư nhân thay vì chỉ giới hạn ở từng ngành riêng lẻ như nhiều luật tại Mỹ — [Office of the Privacy Commissioner of Canada — PIPEDA](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/)."
    },
    {
      "id": 65,
      "orig_num": 65,
      "chapter": 1,
      "question": "What does informed consent require in the context of AI?",
      "options": [
        {
          "letter": "A",
          "text": "Legal approval of AI patents"
        },
        {
          "letter": "B",
          "text": "Clear communication of data use and user permission"
        },
        {
          "letter": "C",
          "text": "Selling user data to partners"
        },
        {
          "letter": "D",
          "text": "Disabling all tracking features"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Đồng ý có hiểu biết đòi hỏi thông báo rõ ràng cách sử dụng dữ liệu và nhận được sự cho phép minh bạch của người dùng — [GDPR Article 5](https://www.dataprotection.ie/en/individuals/data-protection-basics/principles-data-protection) và [Beijing AI Principles](https://www.scribd.com/document/843650875/C-12-Beijing-AI-Principles-2019)."
    },
    {
      "id": 66,
      "orig_num": 66,
      "chapter": 1,
      "question": "If you were faced with an AI system that identifies exactly what individuals will be infected in a pandemic of a novel disease before the first case occurs, what kind of AI is this?",
      "options": [
        {
          "letter": "A",
          "text": "Narrow AI"
        },
        {
          "letter": "B",
          "text": "General AI"
        },
        {
          "letter": "C",
          "text": "Superintelligence"
        },
        {
          "letter": "D",
          "text": "Basic AI"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khả năng dự đoán chính xác từng cá nhân sẽ nhiễm một *dịch bệnh hoàn toàn mới* ngay cả *trước khi ca bệnh đầu tiên xuất hiện* vượt xa năng lực trí tuệ con người và AI hẹp hiện đại, thuộc cấp độ Siêu trí tuệ (*Superintelligence*) — [CertNexus CEET Exam Key](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l-1/20647078/)."
    },
    {
      "id": 67,
      "orig_num": 67,
      "chapter": 1,
      "question": "Which of the following resources does the National Institute of Standards and Technology (NIST) provide to organizations?",
      "options": [
        {
          "letter": "A",
          "text": "Measurement technologies"
        },
        {
          "letter": "B",
          "text": "Reference materials"
        },
        {
          "letter": "C",
          "text": "Security tools"
        },
        {
          "letter": "D",
          "text": "Industrial configurations"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "NIST nổi tiếng cung cấp hơn 1.200 *Standard Reference Materials (SRMs)* (vật liệu/tài liệu tham chiếu chuẩn) giúp các tổ chức hiệu chuẩn đo lường và đảm bảo chất lượng — [NIST Standard Reference Materials](https://www.nist.gov/srm)."
    },
    {
      "id": 68,
      "orig_num": 68,
      "chapter": 1,
      "question": "Which method can be implemented to effectively communicate with the media during an ethical crisis?",
      "options": [
        {
          "letter": "A",
          "text": "Provide regular updates to keep the media informed"
        },
        {
          "letter": "B",
          "text": "Ignore media inquiries until the crisis resolves"
        },
        {
          "letter": "C",
          "text": "Offer incentives for positive coverage"
        },
        {
          "letter": "D",
          "text": "Release information only to major news networks"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Cập nhật thông tin định kỳ, minh bạch cho báo chí giúp kiểm soát câu chuyện khủng hoảng và ngăn tin đồn sai lệch — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 69,
      "orig_num": 69,
      "chapter": 1,
      "question": "What percentage of frameworks include privacy as core tenet?",
      "options": [
        {
          "letter": "A",
          "text": "50%"
        },
        {
          "letter": "B",
          "text": "85%"
        },
        {
          "letter": "C",
          "text": "25%"
        },
        {
          "letter": "D",
          "text": "99%"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "[Berkman Klein Center — Principled AI (2020)](https://cyber.harvard.edu/publication/2020/principled-ai) ghi nhận 97% (gần 99%) văn bản nguyên tắc AI chứa Privacy.\nGhi chú: Theo khảo sát nổi tiếng [Berkman Klein Center — Principled AI (2020)](https://www.researchgate.net/publication/339138141_Principled_Artificial_Intelligence_Mapping_Consensus_in_Ethical_and_Rights-Based_Approaches_to_Principles_for_AI), **97%** các bộ khung đạo đức AI có nguyên tắc Privacy — đáp án chuẩn trong ngân hàng đề [ITE302c](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/certified-ethical-emerging-technologist/ite302-c-cau-hoi-va-dap-an-2-file/170150354) là **D. 99%**."
    },
    {
      "id": 70,
      "orig_num": 70,
      "chapter": 1,
      "question": "An example of automation bias is",
      "options": [
        {
          "letter": "A",
          "text": "using biased survey data instead of parsed survey data"
        },
        {
          "letter": "B",
          "text": "using parsed twitter data over parsed Facebook data"
        },
        {
          "letter": "C",
          "text": "using new data over existing data"
        },
        {
          "letter": "D",
          "text": "using scraped twitter data over survey data"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Thiên lệch tự động hóa trong thu thập dữ liệu thể hiện ở việc ưu tiên dữ liệu thu thập tự động (như dữ liệu cào từ Twitter) hơn dữ liệu khảo sát có cấu trúc chỉ vì nó tự động và dồi dào — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 71,
      "orig_num": 71,
      "chapter": 1,
      "question": "What is one outcome of not considering ethics in algorithm design?",
      "options": [
        {
          "letter": "A",
          "text": "Lower electricity bilis"
        },
        {
          "letter": "B",
          "text": "Enhanced system performance"
        },
        {
          "letter": "C",
          "text": "Discriminatory or unsafe results"
        },
        {
          "letter": "D",
          "text": "Better customer loyalty"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Bỏ qua đạo đức trong thiết kế thuật toán dẫn đến kết quả phân biệt đối xử hoặc mất an toàn cho người dùng — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 72,
      "orig_num": 72,
      "chapter": 1,
      "question": "How do AI and other data-driven technologies use probability?",
      "options": [
        {
          "letter": "A",
          "text": "By determining the objective likelihood of some event happening"
        },
        {
          "letter": "B",
          "text": "By estimating the likelihood of some event happening without input data"
        },
        {
          "letter": "C",
          "text": "By providing a model of belief about the likelihood of some event happening"
        },
        {
          "letter": "D",
          "text": "By guaranteeing that some event will occur with 100% likelihood"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Các mô hình AI dựa trên dữ liệu sử dụng xác suất (đặc biệt theo cách tiếp cận Bayes) để mô hình hóa mức độ tin cậy/khả năng xảy ra của sự kiện dựa trên dữ liệu quan sát — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 73,
      "orig_num": 73,
      "chapter": 1,
      "question": "Which of the following is a key element of communications with internal and external stakeholders regarding an organization's ethics policies?",
      "options": [
        {
          "letter": "A",
          "text": "Simple to follow examples"
        },
        {
          "letter": "B",
          "text": "Daily communications"
        },
        {
          "letter": "C",
          "text": "Dense procedural descriptions"
        },
        {
          "letter": "D",
          "text": "Flexible verbiage"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Các ví dụ đơn giản, dễ làm theo giúp cả nhân viên nội bộ lẫn bên liên quan bên ngoài hiểu rõ cách áp dụng chính sách đạo đức vào thực tiễn — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 74,
      "orig_num": 74,
      "chapter": 1,
      "question": "In which of the following could STRIDE or VAST classifications be applied?",
      "options": [
        {
          "letter": "A",
          "text": "Black box mitigation methods"
        },
        {
          "letter": "B",
          "text": "Network optimization tools"
        },
        {
          "letter": "C",
          "text": "Bias mitigation techniques"
        },
        {
          "letter": "D",
          "text": "Threat modeling or analysis tools"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) và VAST là hai phương pháp chuẩn dùng trong mô hình hóa mối đe dọa (*threat modeling*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 75,
      "orig_num": 75,
      "chapter": 1,
      "question": "Which of the following statements are promoted by the categorical imperative? (Select three)",
      "options": [
        {
          "letter": "A",
          "text": "You have a moral duty to choose your actions based on their potential outcomes"
        },
        {
          "letter": "B",
          "text": "Act in such a way that your actions may become a universal law"
        },
        {
          "letter": "C",
          "text": "Don't treat people as a means to an end; treat them always as an end."
        },
        {
          "letter": "D",
          "text": "Each person must use reason to will moral laws"
        }
      ],
      "correct": [
        "B",
        "C",
        "D"
      ],
      "explanation": "Mệnh lệnh tuyệt đối (Categorical Imperative) của Immanuel Kant thuộc đạo đức nghĩa vụ luận (Deontology) gồm 3 công thức cốt lõi tương ứng B, C, D (còn A là hệ quả luận/Utilitarianism) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 76,
      "orig_num": 76,
      "chapter": 1,
      "question": "Which technique helps improve algorithmic fairness?",
      "options": [
        {
          "letter": "A",
          "text": "Using larger datasets only"
        },
        {
          "letter": "B",
          "text": "Bias testing and diverse training data"
        },
        {
          "letter": "C",
          "text": "Increasing processing speed"
        },
        {
          "letter": "D",
          "text": "Reducing system complexity"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Kiểm thử thiên lệch định kỳ và sử dụng tập dữ liệu huấn luyện đa dạng, mang tính đại diện giúp cải thiện tính công bằng của thuật toán — [IBM AI Fairness 360](https://research.ibm.com/blog/ai-fairness-360)."
    },
    {
      "id": 77,
      "orig_num": 77,
      "chapter": 1,
      "question": "What is non-maleficence?",
      "options": [
        {
          "letter": "A",
          "text": "The principle of doing no harm"
        },
        {
          "letter": "B",
          "text": "The principle of having no bias"
        },
        {
          "letter": "C",
          "text": "The principle of having no security risk."
        },
        {
          "letter": "D",
          "text": "The principle of having security risk"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Nguyên tắc *Non-maleficence* trong đạo đức học và đạo đức AI nghĩa là *\"không gây hại\"* (do no harm) — [Jobin et al., *Nature Machine Intelligence* (2019)](https://www.chapterpal.com/s/ry6usr0g/the-global-landscape-of-ai-ethics-guidelines)."
    },
    {
      "id": 78,
      "orig_num": 78,
      "chapter": 1,
      "question": "Which principle emphasizes treating people as ends in themselves, not merely as means?",
      "options": [
        {
          "letter": "A",
          "text": "Utilitarianism"
        },
        {
          "letter": "B",
          "text": "Virtue ethics"
        },
        {
          "letter": "C",
          "text": "Kantian deontology"
        },
        {
          "letter": "D",
          "text": "Social contract theory"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Công thức Nhân tính (Formula of Humanity) trong nghĩa vụ luận Kant nhấn mạnh luôn coi con người là mục đích tự thân, không bao giờ chỉ là phương tiện — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 79,
      "orig_num": 79,
      "chapter": 1,
      "question": "Which element is essential for system accountability?",
      "options": [
        {
          "letter": "A",
          "text": "Complete automation"
        },
        {
          "letter": "B",
          "text": "Clear responsibility assignment"
        },
        {
          "letter": "C",
          "text": "Maximum data collection"
        },
        {
          "letter": "D",
          "text": "Fastest processing speed"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trách nhiệm giải trình (accountability) đòi hỏi phân công trách nhiệm rõ ràng cho các cá nhân/bộ phận liên quan trong suốt vòng đời hệ thống — [Berkman Klein Center — Principled AI](https://cyber.harvard.edu/publication/2020/principled-ai)."
    },
    {
      "id": 80,
      "orig_num": 80,
      "chapter": 1,
      "question": "What is the benefit of hosting a virtual reality press conference over a traditional in-person press conference?",
      "options": [
        {
          "letter": "A",
          "text": "It will be easier to communicate your overall message to your audience."
        },
        {
          "letter": "B",
          "text": "The conference will be easily accessible to all willing participants."
        },
        {
          "letter": "C",
          "text": "The conference can be interactive without the participants needing to be co-located."
        },
        {
          "letter": "D",
          "text": "The participants will be impressed by your leveraging of new and exciting technologies."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Họp báo thực tế ảo (VR) cho phép tương tác trực tiếp mà không yêu cầu người tham gia phải có mặt tại cùng một địa điểm vật lý — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/risk-management/quiz-coursera-quiz-coursera-quiz-coursera/15239745)."
    },
    {
      "id": 81,
      "orig_num": 81,
      "chapter": 1,
      "question": "Why is deciding how to act using moral reasoning not always a feasible goal for human beings?",
      "options": [
        {
          "letter": "A",
          "text": "Most people are not educated on normative ethical theories and therefore cannot perform true moral reasoning"
        },
        {
          "letter": "B",
          "text": "Moral reasoning is too complicated to apply to a real-world situation."
        },
        {
          "letter": "C",
          "text": "Moral reasoning has few tangible benefits for most people."
        },
        {
          "letter": "D",
          "text": "Human decision making is often influenced by emotion and not logic"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Quyết định của con người trong thực tế thường bị chi phối bởi cảm xúc và thiên kiến nhận thức thay vì hoàn toàn dựa trên suy luận đạo đức thuần túy logic — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 82,
      "orig_num": 82,
      "chapter": 1,
      "question": "Our goals for building an ethical predictive model include making sure the results are",
      "options": [
        {
          "letter": "A",
          "text": "precise, explainable, predictable"
        },
        {
          "letter": "B",
          "text": "accurate, precise, fair"
        },
        {
          "letter": "C",
          "text": "precise, methodical, ethical"
        },
        {
          "letter": "D",
          "text": "accurate, fair and explainable"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ba mục tiêu cốt lõi của một mô hình dự đoán đạo đức là chính xác (*accurate*), công bằng (*fair*) và có thể giải thích (*explainable*) — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/ki-3-ai-ite303c-exam-questions-and-answers-with-verified-solutions-2025/14507077/)."
    },
    {
      "id": 83,
      "orig_num": 83,
      "chapter": 1,
      "question": "Which of the following is a misuse of intellectual property (IP) when it comes to ethical accountability for an organization?",
      "options": [
        {
          "letter": "A",
          "text": "Collecting returns on investments made in research and development."
        },
        {
          "letter": "B",
          "text": "Filing a patent for the IP that makes non-obvious information known to the public."
        },
        {
          "letter": "C",
          "text": "Enhancing the security posture of a product or service."
        },
        {
          "letter": "D",
          "text": "Using IP as a defensive mechanism to eschew transparency requirements."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Viện cớ bảo vệ bí mật thương mại/sở hữu trí tuệ (IP) để né tránh nghĩa vụ minh bạch và kiểm toán đạo đức là hành vi lạm dụng IP — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 84,
      "orig_num": 84,
      "chapter": 1,
      "question": "How can organizations ensure continuous ethical improvement?",
      "options": [
        {
          "letter": "A",
          "text": "By implementing systems once and forgetting them"
        },
        {
          "letter": "B",
          "text": "Through regular assessment, feedback, and adaptation"
        },
        {
          "letter": "C",
          "text": "By following competitors only"
        },
        {
          "letter": "D",
          "text": "By focusing solely on compliance"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Cải tiến đạo đức liên tục đòi hỏi đánh giá định kỳ, lắng nghe phản hồi và điều chỉnh theo rủi ro mới phát sinh — [ISO/IEC 42001](https://amtivo.com/ie/iso-certification/iso-42001/)."
    },
    {
      "id": 85,
      "orig_num": 85,
      "chapter": 1,
      "question": "What can be learned from a predictive model should not change if the _____ is either included or excluded in the training set",
      "options": [
        {
          "letter": "A",
          "text": "dataset filter"
        },
        {
          "letter": "B",
          "text": "biased dataset"
        },
        {
          "letter": "C",
          "text": "model fairness score"
        },
        {
          "letter": "D",
          "text": "individual's data"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Đây là định nghĩa cốt lõi của Differential Privacy: kết quả học được từ mô hình gần như không thay đổi dù dữ liệu của một cá nhân cụ thể (*individual's data*) có mặt hay bị loại bỏ khỏi tập huấn luyện — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 86,
      "orig_num": 86,
      "chapter": 1,
      "question": "Why is equity an important principle in emerging tech ethics?",
      "options": [
        {
          "letter": "A",
          "text": "It increases brand value"
        },
        {
          "letter": "B",
          "text": "It ensures fairness in access and outcomes"
        },
        {
          "letter": "C",
          "text": "It simplifies design"
        },
        {
          "letter": "D",
          "text": "It boosts marketing campaigns"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Công bằng (equity) đảm bảo mọi nhóm người đều được tiếp cận công bằng và nhận kết quả không phân biệt đối xử từ công nghệ — [Montreal Declaration for Responsible AI](https://montrealdeclaration-responsibleai.com/about/)."
    },
    {
      "id": 87,
      "orig_num": 87,
      "chapter": 1,
      "question": "Why is it important to engage stakeholders at the beginning of the ethical risk management process?",
      "options": [
        {
          "letter": "A",
          "text": "It proves that you are completely equipped to address any ethical risks in your data-driven systems."
        },
        {
          "letter": "B",
          "text": "It lets stakeholders know that the organization cannot address ethical risks in data-driven systems without input from stakeholders first."
        },
        {
          "letter": "C",
          "text": "It helps the organization avoid legal trouble during the development and deployment of data-driven systems."
        },
        {
          "letter": "D",
          "text": "It demonstrates that the organization is committed to accountability and transparency in their data-driven systems."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Tham vấn các bên liên quan ngay từ giai đoạn đầu thể hiện cam kết thực chất về trách nhiệm giải trình và tính minh bạch — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 88,
      "orig_num": 88,
      "chapter": 1,
      "question": "Why is it important to categorize ethical risks into different types? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "It makes it easier for us to identify and manage different types of risks."
        },
        {
          "letter": "B",
          "text": "It ensures that customers and other external stakeholders know that we take ethical risks seriously."
        },
        {
          "letter": "C",
          "text": "It helps us understand the many complexities involved in different types of ethical risks."
        },
        {
          "letter": "D",
          "text": "It helps us consider risk mitigation in terms of universal tactics that apply to all potential kinds of ethical risk."
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Phân loại rủi ro đạo đức giúp dễ nhận diện, quản lý có hệ thống và hiểu rõ tính phức tạp đặc thù của từng nhóm rủi ro (không có chiến thuật chung cho mọi rủi ro nên D sai) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 89,
      "orig_num": 89,
      "chapter": 1,
      "question": "Which of the following constitute external stakeholders in the context of a code of ethics?",
      "options": [
        {
          "letter": "A",
          "text": "Business managers"
        },
        {
          "letter": "B",
          "text": "Developers"
        },
        {
          "letter": "C",
          "text": "Regulators"
        },
        {
          "letter": "D",
          "text": "Designers"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Cơ quan quản lý (*Regulators*) là bên liên quan bên ngoài (external stakeholders), còn quản lý kinh doanh, lập trình viên và nhà thiết kế đều là bên liên quan nội bộ — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 90,
      "orig_num": 90,
      "chapter": 1,
      "question": "Which ethical framework emphasizes the importance of moral duties and rules when addressing ethical dilemmas?",
      "options": [
        {
          "letter": "A",
          "text": "Deontological Ethics"
        },
        {
          "letter": "B",
          "text": "Ethical Relativism"
        },
        {
          "letter": "C",
          "text": "Utilitarianism"
        },
        {
          "letter": "D",
          "text": "Virtue Ethics"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đạo đức nghĩa vụ luận (Deontological Ethics) nhấn mạnh tuân thủ bổn phận và quy tắc đạo đức bất kể hệ quả — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 91,
      "orig_num": 91,
      "chapter": 1,
      "question": "How can small organizations implement ethical practices with limited resources?",
      "options": [
        {
          "letter": "A",
          "text": "Wait until they grow larger"
        },
        {
          "letter": "B",
          "text": "Focus on core ethical principles and gradual implementation"
        },
        {
          "letter": "C",
          "text": "Copy larger organizations exactly"
        },
        {
          "letter": "D",
          "text": "Ignore ethics until legally required"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Doanh nghiệp nhỏ nên tập trung vào các nguyên tắc đạo đức cốt lõi nhất và triển khai từng bước phù hợp với nguồn lực — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 92,
      "orig_num": 92,
      "chapter": 1,
      "question": "Which of the following types of malware monitors a user's behavior without their knowledge or permission?",
      "options": [
        {
          "letter": "A",
          "text": "Virus"
        },
        {
          "letter": "B",
          "text": "Spyware"
        },
        {
          "letter": "C",
          "text": "Ransomware"
        },
        {
          "letter": "D",
          "text": "Trojan horse"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Phần mềm gián điệp (*Spyware*) được thiết kế để âm thầm theo dõi hoạt động và thu thập dữ liệu người dùng mà không có sự cho phép — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 93,
      "orig_num": 93,
      "chapter": 1,
      "question": "How can artificial intelligence facilitate feedback and monitoring processes in crisis communication strategies?",
      "options": [
        {
          "letter": "A",
          "text": "By automating sentiment analysis to gauge public opinion"
        },
        {
          "letter": "B",
          "text": "By creating holding statements for immediate use"
        },
        {
          "letter": "C",
          "text": "By replacing human oversight in communication strategies"
        },
        {
          "letter": "D",
          "text": "By predicting future crises through historical data analysis"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "AI hỗ trợ giám sát truyền thông khủng hoảng bằng cách tự động hóa phân tích cảm xúc (*sentiment analysis*) để nắm bắt nhanh dư luận — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 94,
      "orig_num": 94,
      "chapter": 1,
      "question": "Which of the following are potential training data inadequacies that you should communicate to your users in support of transparency? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "The amount of time it took to collect the data"
        },
        {
          "letter": "B",
          "text": "Any known bias in the sample data."
        },
        {
          "letter": "C",
          "text": "The relatively large size of a dataset used in training."
        },
        {
          "letter": "D",
          "text": "Any missing values in the dataset and how they were handled."
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Để đảm bảo tính minh bạch về chất lượng dữ liệu, cần công bố các thiên lệch đã biết trong mẫu dữ liệu và các giá trị bị thiếu cũng như cách xử lý chúng — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/certified-ethical-emerging-technologist/ite302-c-cau-hoi-va-dap-an-2-file/170150354)."
    },
    {
      "id": 95,
      "orig_num": 95,
      "chapter": 1,
      "question": "Unknown Unknowns refer to",
      "options": [
        {
          "letter": "A",
          "text": "being unsure about the morals of the research team"
        },
        {
          "letter": "B",
          "text": "lack of explainability and what a model is actually looking at to make it's prediction"
        },
        {
          "letter": "C",
          "text": "facing unknown empirical data with an incomplete dataset"
        },
        {
          "letter": "D",
          "text": "an uncertainty of how the data is gathered"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong môn đạo đức mô hình dự đoán, *\"Unknown Unknowns\"* chỉ sự thiếu khả năng giải thích — ta thậm chí không biết mô hình thực sự đang dựa vào đặc trưng nào để đưa ra dự đoán — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/ki-3-ai-ite303c-exam-questions-and-answers-with-verified-solutions-2025/14507077/)."
    },
    {
      "id": 96,
      "orig_num": 96,
      "chapter": 1,
      "question": "A type of artificial intelligence that outperforms humans in all tasks is known as",
      "options": [
        {
          "letter": "A",
          "text": "General AI"
        },
        {
          "letter": "B",
          "text": "Outwit AI"
        },
        {
          "letter": "C",
          "text": "Specific AI"
        },
        {
          "letter": "D",
          "text": "Encompassing AI"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong phân loại của khóa học ITE303c/ITE302c (đối chiếu với Narrow AI — chỉ vượt trội ở một tác vụ xác định), **General AI** được định nghĩa là loại AI vượt trội con người trong mọi tác vụ — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 97,
      "orig_num": 97,
      "chapter": 1,
      "question": "Identify the privacy risks associated with data collection, transmission, storage, and access in ambient intelligence systems. Which risk is most prevalent due to constant data monitoring?",
      "options": [
        {
          "letter": "A",
          "text": "Unauthorized data access"
        },
        {
          "letter": "B",
          "text": "Enhanced data analytics"
        },
        {
          "letter": "C",
          "text": "Improved user experience"
        },
        {
          "letter": "D",
          "text": "Optimized resource allocation"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Giám sát dữ liệu liên tục trong hệ thống trí tuệ môi trường (Ambient Intelligence / IoT) làm gia tăng mạnh rủi ro truy cập trái phép vào dữ liệu riêng tư — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 98,
      "orig_num": 98,
      "chapter": 1,
      "question": "Which psychological reason contributes to automation bias?",
      "options": [
        {
          "letter": "A",
          "text": "Over-reliance on technology"
        },
        {
          "letter": "B",
          "text": "Fear of technology"
        },
        {
          "letter": "C",
          "text": "Lack of technical skills"
        },
        {
          "letter": "D",
          "text": "Distrust in human judgment"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Sự phụ thuộc quá mức vào công nghệ (*over-reliance on technology*) là nguyên nhân tâm lý cốt lõi gây ra thiên lệch tự động hóa — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/certified-ethical-emerging-technologist/ite302-c-cau-hoi-va-dap-an-2-file/170150354)."
    },
    {
      "id": 99,
      "orig_num": 99,
      "chapter": 1,
      "question": "The nature of a predictive model may reveal",
      "options": [
        {
          "letter": "A",
          "text": "the researchers behind it"
        },
        {
          "letter": "B",
          "text": "the algorithm's bias"
        },
        {
          "letter": "C",
          "text": "the data it is trained on"
        },
        {
          "letter": "D",
          "text": "the ethics of the individual inputs"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thông qua các kỹ thuật tấn công suy luận thành viên (membership inference) hoặc phân tích đầu ra, bản chất của mô hình dự đoán có thể làm lộ dữ liệu huấn luyện (*the data it is trained on*) — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 100,
      "orig_num": 100,
      "chapter": 1,
      "question": "What is the purpose of change management in terms of creating an ethical organizational culture?",
      "options": [
        {
          "letter": "A",
          "text": "To create a fast transition through training"
        },
        {
          "letter": "B",
          "text": "To create a management transition"
        },
        {
          "letter": "C",
          "text": "To create a smooth transition"
        },
        {
          "letter": "D",
          "text": "To create a slow transition through training"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Quản trị sự thay đổi (change management) giúp quá trình chuyển đổi sang văn hóa đạo đức diễn ra suôn sẻ (*smooth transition*), giảm sức ỳ và phản kháng — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 101,
      "orig_num": 101,
      "chapter": 1,
      "question": "In the following scatter plot, the GrossIncome variable is plotted against the Revenue variable. What type of correlation does this plot suggest?",
      "options": [
        {
          "letter": "A",
          "text": "There is a weak negative correlation between both variables."
        },
        {
          "letter": "B",
          "text": "There is a strong negative correlation between both variables."
        },
        {
          "letter": "C",
          "text": "There is a weak positive correlation between both variables."
        },
        {
          "letter": "D",
          "text": "There is a strong positive correlation between both variables."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Doanh thu (*Revenue*) tăng kéo theo thu nhập gộp (*GrossIncome*) tăng tuyến tính mạnh — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/certified-ethical-emerging-technologist/ite302-c-cau-hoi-va-dap-an-2-file/170150354).\nLưu ý: Tệp `.txt` không đính kèm hình ảnh biểu đồ, nhưng trong bộ câu hỏi chuẩn [CertNexus CEET / ITE302c](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/certified-ethical-emerging-technologist/ite302-c-cau-hoi-va-dap-an-2-file/170150354), biểu đồ GrossIncome so với Revenue biểu diễn tuyến tính đi lên rõ rệt = tương quan dương mạnh."
    },
    {
      "id": 102,
      "orig_num": 102,
      "chapter": 1,
      "question": "Which of the following is the most important idea that a crisis communication program should manage?",
      "options": [
        {
          "letter": "A",
          "text": "The public's perception of a crisis"
        },
        {
          "letter": "B",
          "text": "The real-world effects of a crisis"
        },
        {
          "letter": "C",
          "text": "The individual details of a crisis"
        },
        {
          "letter": "D",
          "text": "Internal stakeholder consensus about how to approach a crisis"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Chương trình truyền thông khủng hoảng tập trung quản trị nhận thức của công chúng (*public's perception*) về cuộc khủng hoảng nhằm bảo vệ uy tín và niềm tin — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 103,
      "orig_num": 103,
      "chapter": 1,
      "question": "What is one risk of ignoring ethical concerns in AI design?",
      "options": [
        {
          "letter": "A",
          "text": "Reduced testing time"
        },
        {
          "letter": "B",
          "text": "Improved speed of deployment"
        },
        {
          "letter": "C",
          "text": "Public backlash and regulatory consequences"
        },
        {
          "letter": "D",
          "text": "Higher profit margins"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Phớt lờ các vấn đề đạo đức trong thiết kế AI dẫn tới phản ứng dữ dội từ công chúng và các chế tài pháp lý — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 104,
      "orig_num": 104,
      "chapter": 1,
      "question": "As a cognitive bias, humans see lack of context/meaning around a piece of information and tend to",
      "options": [
        {
          "letter": "A",
          "text": "fill in gaps with existing knowledge"
        },
        {
          "letter": "B",
          "text": "use biased sources of research"
        },
        {
          "letter": "C",
          "text": "seek authority figures"
        },
        {
          "letter": "D",
          "text": "disagree with their previous beliefs"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Khi thiếu ngữ cảnh, não bộ con người có xu hướng tự lấp đầy khoảng trống bằng kiến thức/định kiến sẵn có (*fill in gaps with existing knowledge*) — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 105,
      "orig_num": 105,
      "chapter": 1,
      "question": "What is the long-term impact of ignoring ethical considerations in technology development?",
      "options": [
        {
          "letter": "A",
          "text": "Faster time to market"
        },
        {
          "letter": "B",
          "text": "Loss of public trust and potential regulatory backlash"
        },
        {
          "letter": "C",
          "text": "Higher profits"
        },
        {
          "letter": "D",
          "text": "Simplified development processes"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Hệ quả dài hạn của việc bỏ qua đạo đức công nghệ là mất niềm tin công chúng và đối mặt với sự siết chặt/trừng phạt từ cơ quan quản lý — [OECD AI Principles](https://academy.evalcommunity.com/oecd-ai-principles/)."
    },
    {
      "id": 106,
      "orig_num": 106,
      "chapter": 1,
      "question": "Which of the following risk categories deals with stakeholder responsibility in creating and using data-driven technologies?",
      "options": [
        {
          "letter": "A",
          "text": "Explainability"
        },
        {
          "letter": "B",
          "text": "Accountability"
        },
        {
          "letter": "C",
          "text": "Transparency"
        },
        {
          "letter": "D",
          "text": "Understandability"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "*Accountability* (trách nhiệm giải trình) là nhóm rủi ro/nguyên tắc quy định trách nhiệm của các bên liên quan trong việc xây dựng và sử dụng công nghệ dữ liệu — [Berkman Klein Center — Principled AI](https://cyber.harvard.edu/publication/2020/principled-ai)."
    },
    {
      "id": 107,
      "orig_num": 107,
      "chapter": 1,
      "question": "Which of the following is one explanation for why cognitive biases exist?",
      "options": [
        {
          "letter": "A",
          "text": "We receive too much information and are overloaded."
        },
        {
          "letter": "B",
          "text": "We use then to help remember things."
        },
        {
          "letter": "C",
          "text": "They help us think logically instead of emotionally."
        },
        {
          "letter": "D",
          "text": "They are taught to us in school"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thiên kiến nhận thức (cognitive biases) hình thành như các đường tắt tư duy (heuristics) do não bộ con người phải xử lý quá tải thông tin — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 108,
      "orig_num": 108,
      "chapter": 1,
      "question": "Pseudocode can best be defined as",
      "options": [
        {
          "letter": "A",
          "text": "an explainable description of code that is meant for humans, not computers"
        },
        {
          "letter": "B",
          "text": "a Python library for machine learning"
        },
        {
          "letter": "C",
          "text": "a middle ground between code and plain writing that can be fed into a computer"
        },
        {
          "letter": "D",
          "text": "a type of JavaScript that is both human and machine-readable"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Mã giả (*pseudocode*) là cách diễn tả logic thuật toán dễ hiểu dành cho con người đọc và trao đổi, không phải mã máy để máy tính thực thi trực tiếp — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 109,
      "orig_num": 109,
      "chapter": 1,
      "question": "How can effective communication mitigate ethical risks in AI and Data Science?",
      "options": [
        {
          "letter": "A",
          "text": "By ensuring transparency and understanding of ethical guidelines"
        },
        {
          "letter": "B",
          "text": "By limiting access to AI technologies"
        },
        {
          "letter": "C",
          "text": "By prioritizing speed over accuracy in data processing"
        },
        {
          "letter": "D",
          "text": "By encouraging the concealment of ethical concerns"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Truyền thông hiệu quả đảm bảo sự minh bạch và giúp mọi thành viên hiểu đúng các hướng dẫn đạo đức, từ đó giảm thiểu rủi ro — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 110,
      "orig_num": 110,
      "chapter": 1,
      "question": "What is a key step in monitoring ethical organizational policies?",
      "options": [
        {
          "letter": "A",
          "text": "Establishing a policy committee"
        },
        {
          "letter": "B",
          "text": "Regular compliance checks"
        },
        {
          "letter": "C",
          "text": "Creating a rewards system"
        },
        {
          "letter": "D",
          "text": "Hosting annual policy workshops"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Kiểm tra tuân thủ định kỳ (*regular compliance checks*) là bước cốt lõi để giám sát việc thực thi chính sách đạo đức trong tổ chức — [ISO/IEC 42001](https://amtivo.com/ie/iso-certification/iso-42001/)."
    },
    {
      "id": 111,
      "orig_num": 111,
      "chapter": 1,
      "question": "Which approach to corporate governance is more likely to create an ethical organizational culture?",
      "options": [
        {
          "letter": "A",
          "text": "A systemic approach with incentive systems"
        },
        {
          "letter": "B",
          "text": "An oversight committee focus on rules."
        },
        {
          "letter": "C",
          "text": "A board focused on legal and regulatory compliance"
        },
        {
          "letter": "D",
          "text": "An oversight committee focus on frameworks"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Cách tiếp cận hệ thống kết hợp cơ chế khuyến khích (*incentive systems*) gắn liền giá trị đạo đức vào vận hành thực tế hiệu quả hơn việc chỉ dựa vào quy tắc cứng nhắc hay tuân thủ pháp lý tối thiểu — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 112,
      "orig_num": 112,
      "chapter": 1,
      "question": "What is the primary motivating factor behind hacktivism?",
      "options": [
        {
          "letter": "A",
          "text": "The desire to make money"
        },
        {
          "letter": "B",
          "text": "The desire to serve an authority figure"
        },
        {
          "letter": "C",
          "text": "The desire to spread fear."
        },
        {
          "letter": "D",
          "text": "The desire for social change."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "*Hacktivism* (kết hợp *hacking* + *activism*) sử dụng tấn công mạng hoặc hành động kỹ thuật số nhằm thúc đẩy mục tiêu chính trị hoặc thay đổi xã hội (*social change*), khác với tội phạm mạng vì tiền — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 113,
      "orig_num": 113,
      "chapter": 1,
      "question": "If one group comprises the majority of the training data, they will skew the dataset and give the model",
      "options": [
        {
          "letter": "A",
          "text": "less fairness for that group"
        },
        {
          "letter": "B",
          "text": "more confidence about that group"
        },
        {
          "letter": "C",
          "text": "less confidence about that group"
        },
        {
          "letter": "D",
          "text": "more fairness for that group"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Nhóm chiếm đa số trong tập huấn luyện có nhiều mẫu dữ liệu hơn nên mô hình đạt độ tin cậy (*more confidence*) và độ chính xác cao hơn trên nhóm đó so với nhóm thiểu số — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 114,
      "orig_num": 114,
      "chapter": 1,
      "question": "Which strategy is key to building and maintaining an ethical organizational culture?",
      "options": [
        {
          "letter": "A",
          "text": "Implementing ethics training and effective sessions"
        },
        {
          "letter": "B",
          "text": "Focusing solely on financial performance"
        },
        {
          "letter": "C",
          "text": "Ignoring regional and diversity differences"
        },
        {
          "letter": "D",
          "text": "Minimizing leadership roles"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Triển khai đào tạo đạo đức thường xuyên và hiệu quả giúp duy trì và củng cố văn hóa đạo đức tổ chức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 115,
      "orig_num": 115,
      "chapter": 1,
      "question": "Which of the following describes an ethical framework?",
      "options": [
        {
          "letter": "A",
          "text": "Ethical frameworks raise timeless ethical questions that are not easily put into action"
        },
        {
          "letter": "B",
          "text": "Ethical frameworks apply meta-ethical theories to everyday business operations."
        },
        {
          "letter": "C",
          "text": "Ethical frameworks consolidate regulatory requirements for an industry."
        },
        {
          "letter": "D",
          "text": "Ethical frameworks seek to mitigate ethical concerns by creating actionable steps"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Khác với lý thuyết triết học mang tính lý tưởng trừu tượng, khung đạo đức (*ethical framework*) chuyển hóa nguyên tắc thành các bước hành động cụ thể (*actionable steps*) nhằm giảm thiểu rủi ro — [CertNexus CEET](https://www.studocu.vn/vn/document/dai-hoc-fpt-ha-noi/ethics-in-it/ite302c-exam-preparation-guide-for-pearson-vue-certification/157748031)."
    },
    {
      "id": 116,
      "orig_num": 116,
      "chapter": 1,
      "question": "Why is it important to take a proactive approach to addressing liability issues?",
      "options": [
        {
          "letter": "A",
          "text": "The law often lags behind innovation"
        },
        {
          "letter": "B",
          "text": "The law is not always applied consistently"
        },
        {
          "letter": "C",
          "text": "The law is not always clear"
        },
        {
          "letter": "D",
          "text": "The law often difficult to understand"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Pháp luật thường đi sau tốc độ đổi mới công nghệ (*the law often lags behind innovation*), nên tổ chức cần chủ động quản trị trách nhiệm pháp lý trước khi luật chính thức ban hành — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 117,
      "orig_num": 117,
      "chapter": 1,
      "question": "What distinguishes consequentialist ethics from deontological ethics?",
      "options": [
        {
          "letter": "A",
          "text": "Consequentialism focuses on outcomes, deontology on duties"
        },
        {
          "letter": "B",
          "text": "Consequentialism ignores results, deontology focuses on happiness"
        },
        {
          "letter": "C",
          "text": "They are essentially the same approach"
        },
        {
          "letter": "D",
          "text": "Consequentialism is newer than deontology"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đạo đức hệ quả luận (Consequentialism) đánh giá hành vi dựa trên kết quả/hệ quả (*outcomes*), còn đạo đức nghĩa vụ luận (Deontology) đánh giá dựa trên bổn phận và quy tắc (*duties*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 118,
      "orig_num": 118,
      "chapter": 1,
      "question": "What does a code of ethics provide for a data-driven organization?",
      "options": [
        {
          "letter": "A",
          "text": "Specific employee salaries"
        },
        {
          "letter": "B",
          "text": "Legal immunity from lawsuits"
        },
        {
          "letter": "C",
          "text": "Guiding values and expectations for ethical behavior"
        },
        {
          "letter": "D",
          "text": "Product development timelines"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Quy tắc đạo đức (*code of ethics*) cung cấp hệ giá trị định hướng và kỳ vọng chuẩn mực hành vi cho toàn bộ tổ chức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 119,
      "orig_num": 119,
      "chapter": 1,
      "question": "Which of the following best describes beneficence?",
      "options": [
        {
          "letter": "A",
          "text": "Beneficence is a term coined by IBM that relates to their Green Horizons initiative in 2014"
        },
        {
          "letter": "B",
          "text": "Beneficence is the promotion of well-being, not just for moral agents like humans, but of animals, the environment, and societies."
        },
        {
          "letter": "C",
          "text": "Beneficence is the promotion of well-being for moral agents like humans"
        },
        {
          "letter": "D",
          "text": "Beneficence is the promotion of efficient systems that perform rapidly and benefit companies."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong đạo đức AI hiện đại, *Beneficence* (làm điều thiện/tạo phúc lợi) mở rộng phạm vi thúc đẩy hạnh phúc không chỉ cho con người mà còn cho động vật, môi trường và xã hội — [CertNexus CEET](https://www.scribd.com/document/850611506/ITE302c-Source)."
    },
    {
      "id": 120,
      "orig_num": 120,
      "chapter": 1,
      "question": "Which of the following are tools of an effective media communication plan? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Mission statement"
        },
        {
          "letter": "B",
          "text": "Press release"
        },
        {
          "letter": "C",
          "text": "Public education campaign"
        },
        {
          "letter": "D",
          "text": "Video briefing"
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Thông cáo báo chí (*press release*) và buổi họp báo/tóm tắt qua video (*video briefing*) là hai công cụ trực tiếp của kế hoạch truyền thông báo chí (*media communication plan*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 121,
      "orig_num": 121,
      "chapter": 1,
      "question": "Which of the following are fundamental risk management tasks? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Mitigation"
        },
        {
          "letter": "B",
          "text": "Authentication"
        },
        {
          "letter": "C",
          "text": "Compliance"
        },
        {
          "letter": "D",
          "text": "Identification"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Nhận diện rủi ro (*Identification*) và giảm thiểu rủi ro (*Mitigation*) là hai nhiệm vụ nền tảng trong quy trình quản trị rủi ro (cùng với *Analysis*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 122,
      "orig_num": 122,
      "chapter": 1,
      "question": "What does \"privacy by design\" mean?",
      "options": [
        {
          "letter": "A",
          "text": "Privacy features added after development"
        },
        {
          "letter": "B",
          "text": "Privacy considerations integrated from the start"
        },
        {
          "letter": "C",
          "text": "Privacy only for premium users"
        },
        {
          "letter": "D",
          "text": "Privacy through legal compliance only"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Nguyên tắc số 3 (*Privacy Embedded into Design*) trong 7 nguyên tắc nền tảng của Ann Cavoukian quy định quyền riêng tư phải được tích hợp ngay từ khâu thiết kế ban đầu — [Privacy by Design — Ann Cavoukian](https://www.sfu.ca/~palys/Cavoukian-2011-PrivacyByDesign-7FoundationalPrinciples.pdf)."
    },
    {
      "id": 123,
      "orig_num": 123,
      "chapter": 1,
      "question": "What should be included in an effective AI risk mitigation plan?",
      "options": [
        {
          "letter": "A",
          "text": "User awareness and system testing"
        },
        {
          "letter": "B",
          "text": "Full data exposure"
        },
        {
          "letter": "C",
          "text": "Elimination of all transparency"
        },
        {
          "letter": "D",
          "text": "Focus only on legal review"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Kế hoạch giảm thiểu rủi ro AI hiệu quả cần nâng cao nhận thức người dùng và kiểm thử hệ thống liên tục để phát hiện lỗi/thiên lệch — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 124,
      "orig_num": 124,
      "chapter": 1,
      "question": "You have a dataset of customers that includes each customer's gender, location, and other personal attributes. The label you are trying to predict is how much sales revenue each customer is likely to generate for the business based on these attributes. What type of machine learning outcome is this problem suited for?",
      "options": [
        {
          "letter": "A",
          "text": "Dimensionality reduction"
        },
        {
          "letter": "B",
          "text": "Regression"
        },
        {
          "letter": "C",
          "text": "Classification"
        },
        {
          "letter": "D",
          "text": "Clustering"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Dự đoán một giá trị số liên tục (doanh thu bán hàng — *sales revenue*) là bài toán Hồi quy (*Regression*) trong học có giám sát — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 125,
      "orig_num": 125,
      "chapter": 1,
      "question": "K-anonymity in a dataset is achieved when each individual cannot be",
      "options": [
        {
          "letter": "A",
          "text": "distinguished from at least K individuals who are also in the dataset"
        },
        {
          "letter": "B",
          "text": "reidentified in K datasets"
        },
        {
          "letter": "C",
          "text": "hidden from a quasi-identifier column as long as K individuals belong"
        },
        {
          "letter": "D",
          "text": "harmed from datasets with K individuals belonging to the sensitive class"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo định nghĩa k-anonymity trong [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/).\nLưu ý định nghĩa chặt trong bài báo Sweeney 2002 là k - 1 cá nhân khác, tức thuộc nhóm ít nhất k cá nhân; trong đề chuẩn ITE303c/ITE302c đáp án chính xác là A"
    },
    {
      "id": 126,
      "orig_num": 126,
      "chapter": 1,
      "question": "What is a potential impact of a privacy breach on an organization?",
      "options": [
        {
          "letter": "A",
          "text": "Loss of customer trust and potential legal penalties"
        },
        {
          "letter": "B",
          "text": "Improved public reputation and trust"
        },
        {
          "letter": "C",
          "text": "Increase in data security measures"
        },
        {
          "letter": "D",
          "text": "Enhanced employee morale"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Rò rỉ quyền riêng tư làm sụt giảm niềm tin khách hàng và khiến tổ chức chịu án phạt nặng theo luật như [GDPR](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en) hoặc [CCPA](https://oag.ca.gov/privacy/ccpa)."
    },
    {
      "id": 127,
      "orig_num": 127,
      "chapter": 1,
      "question": "Why is it important for organizations to manage privacy risks effectively?",
      "options": [
        {
          "letter": "A",
          "text": "To protect stakeholder trust and comply with legal regulations"
        },
        {
          "letter": "B",
          "text": "To decrease the cost of cybersecurity measures"
        },
        {
          "letter": "C",
          "text": "To outsource data handling to third parties"
        },
        {
          "letter": "D",
          "text": "To reduce employee training on data protection"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Quản trị tốt rủi ro quyền riêng tư vừa bảo vệ niềm tin của các bên liên quan vừa đảm bảo tuân thủ quy định pháp lý — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 128,
      "orig_num": 128,
      "chapter": 1,
      "question": "Plausible deniability refers to the ability of the individual to",
      "options": [
        {
          "letter": "A",
          "text": "express their participation in a study"
        },
        {
          "letter": "B",
          "text": "remove themselves from a machine learning dataset"
        },
        {
          "letter": "C",
          "text": "doubt the results of a study"
        },
        {
          "letter": "D",
          "text": "claim their score was randomized response"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong quyền riêng tư vi sai cục bộ (local differential privacy) dùng cơ chế trả lời ngẫu nhiên (*randomized response*), cá nhân có khả năng phủ nhận hợp lý (*plausible deniability*) bằng cách khẳng định câu trả lời của mình là do tung đồng xu ngẫu nhiên — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 129,
      "orig_num": 129,
      "chapter": 1,
      "question": "Which of the following types of bias emerges when the same data is sampled over and over again, limiting a model's perspective?",
      "options": [
        {
          "letter": "A",
          "text": "Confirmation bias"
        },
        {
          "letter": "B",
          "text": "Implicit bias"
        },
        {
          "letter": "C",
          "text": "Temporal bias"
        },
        {
          "letter": "D",
          "text": "Reinforcement bias"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Thiên lệch củng cố (*Reinforcement bias*) xảy ra khi mô hình lặp đi lặp lại việc lấy mẫu từ cùng một nguồn/kết quả đầu ra cũ, làm thu hẹp góc nhìn của mô hình — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 130,
      "orig_num": 130,
      "chapter": 1,
      "question": "Which of the following are transport encryption protocols? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "SSH/TLS"
        },
        {
          "letter": "B",
          "text": "SSH"
        },
        {
          "letter": "C",
          "text": "FTP"
        },
        {
          "letter": "D",
          "text": "HTTP"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "SSL/TLS và SSH đều là giao thức mã hóa dữ liệu trên đường truyền (*transport encryption protocols*), còn FTP và HTTP truyền dữ liệu dạng bản rõ không mã hóa — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/).\nlỗi đánh máy trong tệp gốc của `SSL/TLS`"
    },
    {
      "id": 131,
      "orig_num": 131,
      "chapter": 1,
      "question": "Which of the following is a technique used by the Python tool Alibi to produce a subset of features that will usually result in the same model prediction?",
      "options": [
        {
          "letter": "A",
          "text": "Local Interpretable Model-Agnostic Explanations"
        },
        {
          "letter": "B",
          "text": "Shapley value"
        },
        {
          "letter": "C",
          "text": "Anchor Explanations"
        },
        {
          "letter": "D",
          "text": "Perturbation"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thư viện **Alibi Explain** triển khai phương pháp *Anchor Explanations* (Ribeiro et al.) để tìm tập con các đặc trưng (\"mỏ neo\") đủ để mô hình gần như luôn giữ nguyên cùng một dự đoán — [Alibi Explain Documentation — Anchors](https://docs.seldon.ai/alibi-explain/explanations/methods/anchors)."
    },
    {
      "id": 132,
      "orig_num": 132,
      "chapter": 1,
      "question": "Which approach best supports ethical decision-making in fast-paced tech environments?",
      "options": [
        {
          "letter": "A",
          "text": "Slow down all processes"
        },
        {
          "letter": "B",
          "text": "Establish clear ethical guidelines and rapid consultation processes"
        },
        {
          "letter": "C",
          "text": "Make all decisions later"
        },
        {
          "letter": "D",
          "text": "Ignore ethics during development"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Kết hợp hướng dẫn đạo đức rõ ràng với quy trình tham vấn nhanh giúp đội ngũ ra quyết định có trách nhiệm mà không làm đình trệ đổi mới — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 133,
      "orig_num": 133,
      "chapter": 1,
      "question": "How does the low likelihood of a crisis relate to its potential impact?",
      "options": [
        {
          "letter": "A",
          "text": "A crisis with low likelihood tends to have moderate impact."
        },
        {
          "letter": "B",
          "text": "A crisis with low likelihood tends to have high impact."
        },
        {
          "letter": "C",
          "text": "A crisis with low likelihood tends to have little to no effect on its impact."
        },
        {
          "letter": "D",
          "text": "A crisis with low likelihood tends to have low impact."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong quản trị khủng hoảng (khái niệm \"Thiên nga đen\" — Black Swan trong [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/certified-ethical-emerging-technologist/fe-itec-tu-lam-tu-xong-chia-se/54341980)), những khủng hoảng có xác suất xảy ra thấp (*low likelihood*) thường kéo theo tác động cực lớn (*high impact*)."
    },
    {
      "id": 134,
      "orig_num": 134,
      "chapter": 1,
      "question": "What is the significance of cultural considerations in global ethics?",
      "options": [
        {
          "letter": "A",
          "text": "They can be ignored in digital contexts"
        },
        {
          "letter": "B",
          "text": "They require adaptation of ethical approaches"
        },
        {
          "letter": "C",
          "text": "They complicate ethical frameworks unnecessarily"
        },
        {
          "letter": "D",
          "text": "They are only relevant for local businesses"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khác biệt văn hóa toàn cầu đòi hỏi tổ chức phải điều chỉnh linh hoạt cách tiếp cận và triển khai đạo đức cho phù hợp với từng bối cảnh địa phương — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 135,
      "orig_num": 135,
      "chapter": 1,
      "question": "When conducting a business impact assessment (BIA), why is it important to interview or survey personnel at the ground level, not just managers and other higher-ups?",
      "options": [
        {
          "letter": "A",
          "text": "They are more likely to be candid and give forthright responses."
        },
        {
          "letter": "B",
          "text": "They may have more institutional knowledge about a subject than managers."
        },
        {
          "letter": "C",
          "text": "They are more likely to find the time to complete an interview or survey."
        },
        {
          "letter": "D",
          "text": "They have a greater obligation to answer questions."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Nhân sự trực tiếp vận hành ở cấp cơ sở thường nắm rõ quy trình thực tế và tri thức tổ chức (*institutional knowledge*) chi tiết hơn cả cấp quản lý — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/risk-management/quiz-coursera-quiz-coursera-quiz-coursera/15239745)."
    },
    {
      "id": 136,
      "orig_num": 136,
      "chapter": 1,
      "question": "Which of the following is an adequate definition of a stakeholder?",
      "options": [
        {
          "letter": "A",
          "text": "All internal employees."
        },
        {
          "letter": "B",
          "text": "All internal employees and external customers."
        },
        {
          "letter": "C",
          "text": "All people who have an impact or are impacted by the organization."
        },
        {
          "letter": "D",
          "text": "All people in the company."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Định nghĩa chuẩn của bên liên quan (*stakeholder*): bất kỳ cá nhân hoặc nhóm nào có thể tác động đến hoặc chịu tác động bởi hoạt động của tổ chức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 137,
      "orig_num": 137,
      "chapter": 1,
      "question": "What is crucial during an ethical crisis communication?",
      "options": [
        {
          "letter": "A",
          "text": "Hiding the problem"
        },
        {
          "letter": "B",
          "text": "Transparency and prompt response"
        },
        {
          "letter": "C",
          "text": "Delaying all communications"
        },
        {
          "letter": "D",
          "text": "Blaming external factors only"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Minh bạch và phản hồi kịp thời (*transparency and prompt response*) là yếu tố then chốt để giữ niềm tin trong khủng hoảng đạo đức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 138,
      "orig_num": 138,
      "chapter": 1,
      "question": "To uphold transparency and explainability, communication about data-driven technologies should be....",
      "options": [
        {
          "letter": "A",
          "text": "Clear, concise, and coherent."
        },
        {
          "letter": "B",
          "text": "Complex, convincing, and contained."
        },
        {
          "letter": "C",
          "text": "Caring, consistent, and creative."
        },
        {
          "letter": "D",
          "text": "Long, complex and iterative."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Nguyên tắc 3C trong truyền thông minh bạch về công nghệ dữ liệu là Rõ ràng (*Clear*), Súc tích (*Concise*) và Mạch lạc (*Coherent*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 139,
      "orig_num": 139,
      "chapter": 1,
      "question": "Why is it important to maintain public trust?",
      "options": [
        {
          "letter": "A",
          "text": "Trust, once lost, is difficult to regain."
        },
        {
          "letter": "B",
          "text": "Trust is required to avoid legal pitfalls."
        },
        {
          "letter": "C",
          "text": "Trust can be used against the organization."
        },
        {
          "letter": "D",
          "text": "Trust is the new trend of organization."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Niềm tin của công chúng rất mong manh — một khi đã đánh mất thì cực kỳ khó khôi phục — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 140,
      "orig_num": 140,
      "chapter": 1,
      "question": "What is the purpose of a business impact assessment in the risk management process?",
      "options": [
        {
          "letter": "A",
          "text": "To evaluate the consequences of disruptions and help plan recovery strategies"
        },
        {
          "letter": "B",
          "text": "To improve the technical specifications of products for better market competitiveness"
        },
        {
          "letter": "C",
          "text": "To assess employee satisfaction and workplace harmony"
        },
        {
          "letter": "D",
          "text": "To analyze financial growth and expansion opportunities"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đánh giá tác động kinh doanh (BIA) phân tích hệ quả của các sự cố gián đoạn hoạt động nhằm lập kế hoạch phục hồi — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 141,
      "orig_num": 141,
      "chapter": 1,
      "question": "In the context of open data, what is FAIR?",
      "options": [
        {
          "letter": "A",
          "text": "A reference to fair competition, which makes open data possible."
        },
        {
          "letter": "B",
          "text": "An acronym for fundamental artificial intelligence research."
        },
        {
          "letter": "C",
          "text": "An acronym for finance accountability intelligence research."
        },
        {
          "letter": "D",
          "text": "An acronym for findable, accessible, interoperable, and reusable."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Nguyên tắc dữ liệu **FAIR** (Wilkinson et al., *Scientific Data*, 2016) viết tắt của *Findable, Accessible, Interoperable, and Reusable* — [GO FAIR Foundation — FAIR Principles](https://gofair.kr/en/about/fair-principles/)."
    },
    {
      "id": 142,
      "orig_num": 142,
      "chapter": 1,
      "question": "At what point should ethical consideration ideally be applied to emerging technologies?",
      "options": [
        {
          "letter": "A",
          "text": "Once an ethical issue has received negative feedback in public media."
        },
        {
          "letter": "B",
          "text": "Upon delivery, with appropriate warranties where necessary."
        },
        {
          "letter": "C",
          "text": "During periodic reviews, with ongoing customer feedback solicited."
        },
        {
          "letter": "D",
          "text": "From its inception, through maintenance, to applying foresight regarding its decommissioning."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Đạo đức công nghệ phải được áp dụng xuyên suốt toàn bộ vòng đời hệ thống: từ khi hình thành ý tưởng (*inception*), thiết kế, bảo trì cho đến khi ngừng vận hành (*decommissioning*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 143,
      "orig_num": 143,
      "chapter": 1,
      "question": "Which of the following is a type of technology contract that establishes the goals of both parties and describes how those goals will be achieved?",
      "options": [
        {
          "letter": "A",
          "text": "Software as a Service (SaaS)"
        },
        {
          "letter": "B",
          "text": "Terms of Service (ToS)"
        },
        {
          "letter": "C",
          "text": "End-user license agreement (EULA)"
        },
        {
          "letter": "D",
          "text": "Service-level agreement (SLA)"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Thỏa thuận mức dịch vụ (*Service-Level Agreement — SLA*) xác định rõ mục tiêu, cam kết chất lượng và cách thức đạt được mục tiêu giữa nhà cung cấp và khách hàng — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 144,
      "orig_num": 144,
      "chapter": 1,
      "question": "An algorithm that takes an input, tries 10 different sorting techniques, and uses the best fit on the next 100 inputs is best described as a",
      "options": [
        {
          "letter": "A",
          "text": "implicit algorithm"
        },
        {
          "letter": "B",
          "text": "data algorithm"
        },
        {
          "letter": "C",
          "text": "learning algorithm"
        },
        {
          "letter": "D",
          "text": "explicit algorithm"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thuật toán học (*learning algorithm*) rút kinh nghiệm từ kết quả đầu ra/hiệu năng trước đó để tự điều chỉnh phương pháp tối ưu cho các đầu vào tiếp theo — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 145,
      "orig_num": 145,
      "chapter": 1,
      "question": "Which of the following describe important aspects in the role of an ethical AI engineer? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Cleaning and sorting data, and auditing for bias."
        },
        {
          "letter": "B",
          "text": "Building and maintaining computational hardware."
        },
        {
          "letter": "C",
          "text": "Writing new equations to express intelligence."
        },
        {
          "letter": "D",
          "text": "Keeping up with the latest developments and vulnerabilities."
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Kỹ sư AI đạo đức chịu trách nhiệm làm sạch/kiểm toán dữ liệu để loại bỏ thiên lệch và liên tục cập nhật các lỗ hổng/tiến bộ mới nhất — [CertNexus CEET Exam Key](https://www.docsity.com/en/docs/ite302c-exam-20242025-with-100percent-accurate-solutions/11689030/)."
    },
    {
      "id": 146,
      "orig_num": 146,
      "chapter": 1,
      "question": "The pessimist view of general AI references a scenario in which advancement is _____",
      "options": [
        {
          "letter": "A",
          "text": "winner take all"
        },
        {
          "letter": "B",
          "text": "a potential extinction event"
        },
        {
          "letter": "C",
          "text": "creating AI for all governments"
        },
        {
          "letter": "D",
          "text": "impossible"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong bài giảng ITE303c/ITE302c, quan điểm bi quan về sự phát triển của AGI đề cập đến kịch bản *\"winner take all\"* (bên đạt được trước sẽ độc chiếm toàn bộ sức mạnh và lợi thế) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 147,
      "orig_num": 147,
      "chapter": 1,
      "question": "Your Vice President of Sales decides to add more sales representatives for the summer based on analyses of sales trends over the last five years. What level of information is she acting on?",
      "options": [
        {
          "letter": "A",
          "text": "Information"
        },
        {
          "letter": "B",
          "text": "Knowledge"
        },
        {
          "letter": "C",
          "text": "Wisdom"
        },
        {
          "letter": "D",
          "text": "Data"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong tháp DIKW (*Data → Information → Knowledge → Wisdom*), việc vận dụng phân tích xu hướng (Knowledge) để đưa ra quyết định hành động chiến lược cho tương lai thuộc cấp độ Trí tuệ/Sáng suốt (*Wisdom*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 148,
      "orig_num": 148,
      "chapter": 1,
      "question": "Which of the following describes an opt-out policy in regards to the collection of private data?",
      "options": [
        {
          "letter": "A",
          "text": "Data about that user isn't collected until that user explicitly states you are allowed to."
        },
        {
          "letter": "B",
          "text": "Data about the user is always collected, regardless of the user's consent."
        },
        {
          "letter": "C",
          "text": "Data about the user is automatically collected unless that user explicitly states that you should not do so."
        },
        {
          "letter": "D",
          "text": "Data about the user is never collected, regardless of the user's consent."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Chính sách *opt-out* mặc định tự động thu thập dữ liệu cho đến khi người dùng chủ động yêu cầu từ chối — [CCPA — California Office of the Attorney General](https://oag.ca.gov/privacy/ccpa)."
    },
    {
      "id": 149,
      "orig_num": 149,
      "chapter": 1,
      "question": "What's the difference between a basic and learning algorithm?",
      "options": [
        {
          "letter": "A",
          "text": "A basic algorithm takes an input, while a learning algorithm takes an input and gets an output"
        },
        {
          "letter": "B",
          "text": "A basic algorithm takes an input and gets an output, while a learning algorithm takes multiple inputs and gets multiple outputs"
        },
        {
          "letter": "C",
          "text": "A basic algorithm takes an input, gets an output, while a learning algorithm takes multiple inputs and gets multiple outputs"
        },
        {
          "letter": "D",
          "text": "An basic algorithm takes an input and gets an output, while a learning algorithm uses the output on the next input"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Thuật toán cơ bản xử lý đầu vào để ra đầu ra theo quy tắc cố định, còn thuật toán học sử dụng kết quả đầu ra/phản hồi để cải thiện quá trình xử lý ở các đầu vào tiếp theo — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 150,
      "orig_num": 150,
      "chapter": 1,
      "question": "How do anonymized datasets fall short of their goal of being anonymous?",
      "options": [
        {
          "letter": "A",
          "text": "Anonymized datasets can be re-identified by anyone holding the hash key"
        },
        {
          "letter": "B",
          "text": "Anonymized datasets aren't actually anonymous because many of the data fields can identify a user"
        },
        {
          "letter": "C",
          "text": "Anonymized datasets can be traced back to the individuals by looking at their browsing history in the app"
        },
        {
          "letter": "D",
          "text": "Anonymized datasets can be combined with other datasets, which can re-identify individuals"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Dữ liệu ẩn danh thông thường vẫn có thể bị tái định danh (*re-identification*) bằng tấn công liên kết (*linkage attack*) khi kết hợp với các tập dữ liệu công khai khác — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 151,
      "orig_num": 151,
      "chapter": 1,
      "question": "Which of the following elements are important aspects of ethical integrity with regards to data? (Select two.)",
      "options": [
        {
          "letter": "A",
          "text": "If the holders of data are trustworthy entities."
        },
        {
          "letter": "B",
          "text": "Whether the data was gathered in an ethical manner."
        },
        {
          "letter": "C",
          "text": "If the data is commercially viable or monetarily valuable."
        },
        {
          "letter": "D",
          "text": "What type of data (audio, visual, etc.) is being collected and/or utilized."
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Tính toàn vẹn đạo đức của dữ liệu (*ethical integrity*) phụ thuộc vào việc dữ liệu có được thu thập một cách đạo đức hay không và đơn vị nắm giữ dữ liệu có đáng tin cậy hay không — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 152,
      "orig_num": 152,
      "chapter": 1,
      "question": "What is ambient intelligence?",
      "options": [
        {
          "letter": "A",
          "text": "Linked IOT technology that collects and stores data about a home or office environment."
        },
        {
          "letter": "B",
          "text": "Linked IOT technology that conducts covert surveillance for the government on the people within its environment."
        },
        {
          "letter": "C",
          "text": "Linked IOT technology that always on and acting to personalize the experience for the people within its environment."
        },
        {
          "letter": "D",
          "text": "Linked IOT technology that collects and stores data about campus environment."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trí tuệ môi trường (*Ambient Intelligence*) là mạng lưới thiết bị IoT liên kết, luôn hoạt động (*always on*) để cá nhân hóa trải nghiệm cho người dùng trong môi trường đó — [CertNexus CEET Exam Key](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l-1/20647078/)."
    },
    {
      "id": 153,
      "orig_num": 153,
      "chapter": 1,
      "question": "Which ethical framework focuses on the greatest good for the greatest number of people?",
      "options": [
        {
          "letter": "A",
          "text": "Utilitarianism"
        },
        {
          "letter": "B",
          "text": "Deontology"
        },
        {
          "letter": "C",
          "text": "Virtue Ethics"
        },
        {
          "letter": "D",
          "text": "Ethical Relativism"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Chủ nghĩa vị lợi (*Utilitarianism* — Jeremy Bentham & John Stuart Mill) đề cao hành động mang lại lợi ích/hạnh phúc lớn nhất cho số đông nhất — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 154,
      "orig_num": 154,
      "chapter": 1,
      "question": "How should organizations handle ethical dilemmas with no clear solutions?",
      "options": [
        {
          "letter": "A",
          "text": "Avoid making decisions"
        },
        {
          "letter": "B",
          "text": "Use systematic ethical analysis and stakeholder engagement"
        },
        {
          "letter": "C",
          "text": "Choose randomly"
        },
        {
          "letter": "D",
          "text": "Follow majority opinion only"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi đối mặt tình thế tiến thoái lưỡng nan đạo đức không có đáp án rõ ràng, tổ chức cần áp dụng phân tích đạo đức có hệ thống và tham vấn các bên liên quan — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 155,
      "orig_num": 155,
      "chapter": 1,
      "question": "What percentage of frameworks include transparency?",
      "options": [
        {
          "letter": "A",
          "text": "50%"
        },
        {
          "letter": "B",
          "text": "75%"
        },
        {
          "letter": "C",
          "text": "85%"
        },
        {
          "letter": "D",
          "text": "95%"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "[Berkman Klein Center — Principled AI (2020)](https://cyber.harvard.edu/publication/2020/principled-ai) (94%) và [Jobin et al. (2019)](https://www.chapterpal.com/s/ry6usr0g/the-global-landscape-of-ai-ethics-guidelines) (86,9%).\nGhi chú: Theo [Berkman Klein Center — Principled AI (2020)](https://www.researchgate.net/publication/339138141_Principled_Artificial_Intelligence_Mapping_Consensus_in_Ethical_and_Rights-Based_Approaches_to_Principles_for_AI), **94%** các văn bản khung đạo đức AI có nguyên tắc Transparency & Explainability — đáp án gần nhất là **95%**. Trong khi đó, theo [Jobin et al. (2019)](https://www.chapterpal.com/s/ry6usr0g/the-global-landscape-of-ai-ethics-guidelines), tỷ lệ trên 84 tài liệu là **86,9%** — gần với **85%**. Nếu đề thi lấy theo Berkman Klein/CertNexus như Câu 69 thì chọn **D. 95%**; nếu theo Jobin et al. là **C. 85%**."
    },
    {
      "id": 156,
      "orig_num": 156,
      "chapter": 1,
      "question": "What tools do researchers have to evaluate the fairness of existing black box models?",
      "options": [
        {
          "letter": "A",
          "text": "Evaluate inputs, evaluate data"
        },
        {
          "letter": "B",
          "text": "Change inputs, evaluate training data"
        },
        {
          "letter": "C",
          "text": "Change inputs, evaluate outputs"
        },
        {
          "letter": "D",
          "text": "Change training data, evaluate outputs"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Vì không thể xem mã nguồn bên trong mô hình hộp đen, nhà nghiên cứu kiểm toán bằng cách thay đổi đầu vào (*change inputs*) và đánh giá sự thay đổi của đầu ra (*evaluate outputs*) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 157,
      "orig_num": 157,
      "chapter": 1,
      "question": "How does the ethical use of data influence organizational culture?",
      "options": [
        {
          "letter": "A",
          "text": "Promotes trust and accountability"
        },
        {
          "letter": "B",
          "text": "Encourages rapid data monetization"
        },
        {
          "letter": "C",
          "text": "Focuses on competitive advantage only"
        },
        {
          "letter": "D",
          "text": "Reduces compliance costs significantly"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Sử dụng dữ liệu có đạo đức củng cố văn hóa tin cậy và trách nhiệm giải trình trong tổ chức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 158,
      "orig_num": 158,
      "chapter": 1,
      "question": "What is the capability caution?",
      "options": [
        {
          "letter": "A",
          "text": "We need to take steps to ensure that humans capabilities are not limited by AI growth"
        },
        {
          "letter": "B",
          "text": "We need to freeze AI's capabilities at the current state so that we can ensure AI systems won't take over the world."
        },
        {
          "letter": "C",
          "text": "We need to remember that we don't know the full extent of what AI systems might become capable of so that we can better plan."
        },
        {
          "letter": "D",
          "text": "We need to remember that we know the full extent of what AI systems might become capable of so that we can better plan."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Nguyên tắc *Capability Caution* nhấn mạnh không nên đặt ra giả định cứng nhắc về giới hạn trên của năng lực AI tương lai, vì ta chưa biết AI có thể phát triển mạnh đến mức nào nên cần lập kế hoạch dự phòng — [Future of Life Institute — Capability Caution](https://futureoflife.org/recent-news/capability-caution-principle/)."
    },
    {
      "id": 159,
      "orig_num": 159,
      "chapter": 1,
      "question": "Which factor is most important for ethical decision-making in uncertain situations?",
      "options": [
        {
          "letter": "A",
          "text": "Following precedent exactly"
        },
        {
          "letter": "B",
          "text": "Applying consistent ethical principles and stakeholder consideration"
        },
        {
          "letter": "C",
          "text": "Choosing the fastest solution"
        },
        {
          "letter": "D",
          "text": "Minimizing costs above all else"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong bối cảnh bất định, áp dụng nhất quán các nguyên tắc đạo đức cốt lõi và cân nhắc quyền lợi các bên liên quan là yếu tố quan trọng nhất — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 160,
      "orig_num": 160,
      "chapter": 1,
      "question": "Dating algorithms become biased mostly through offering users",
      "options": [
        {
          "letter": "A",
          "text": "collaborative filtering"
        },
        {
          "letter": "B",
          "text": "access to separate data models"
        },
        {
          "letter": "C",
          "text": "different ways to match with users"
        },
        {
          "letter": "D",
          "text": "unlimited matches per day"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Lọc cộng tác (*collaborative filtering*) trên ứng dụng hẹn hò gợi ý dựa trên hành vi quá khứ của người dùng tương tự, qua đó khuếch đại định kiến chủng tộc/ngoại hình sẵn có — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 161,
      "orig_num": 161,
      "chapter": 1,
      "question": "What are the duties of an ethics board for data-driven technology organizations?",
      "options": [
        {
          "letter": "A",
          "text": "Response to rapid changes in the field, investigating the ethical implications."
        },
        {
          "letter": "B",
          "text": "Develop resources to be used in ethical decision-making processes."
        },
        {
          "letter": "C",
          "text": "Build a repository of institutional knowledge around ethical practices."
        },
        {
          "letter": "D",
          "text": "All of the others"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Hội đồng đạo đức (Ethics Board) thực hiện cả ba nhiệm vụ: phản ứng trước thay đổi nhanh của lĩnh vực, xây dựng tài nguyên hỗ trợ ra quyết định đạo đức và lưu trữ tri thức thể chế về thực hành đạo đức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 162,
      "orig_num": 162,
      "chapter": 1,
      "question": "Which of the following are possible causes of the limited adoption of a code of ethics within an organization? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Comprehensive coverage of areas of concerns by the code of ethics"
        },
        {
          "letter": "B",
          "text": "Lack of clarity in the code of ethics"
        },
        {
          "letter": "C",
          "text": "Prescriptive language used in the code of ethics"
        },
        {
          "letter": "D",
          "text": "Lack of awareness of the code of ethics and where it is meant to be applied"
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Hai nguyên nhân chính khiến quy tắc đạo đức ít được áp dụng trong thực tế là nội dung thiếu rõ ràng (*lack of clarity*) và nhân viên thiếu nhận thức về sự tồn tại cũng như phạm vi áp dụng của nó (*lack of awareness*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 163,
      "orig_num": 163,
      "chapter": 1,
      "question": "What strategy can help promote an ethical organizational culture using Data Science?",
      "options": [
        {
          "letter": "A",
          "text": "Incorporating ethical guidelines into data analytics processes"
        },
        {
          "letter": "B",
          "text": "Relying solely on automated systems for decision-making"
        },
        {
          "letter": "C",
          "text": "Centralizing decision-making to reduce ethical risks"
        },
        {
          "letter": "D",
          "text": "Prioritizing cost reduction over ethical outcomes"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Tích hợp trực tiếp hướng dẫn đạo đức vào quy trình phân tích dữ liệu giúp đạo đức trở thành một phần vận hành thường nhật — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 164,
      "orig_num": 164,
      "chapter": 1,
      "question": "To which of the following groups would a code of ethics not be applicable?",
      "options": [
        {
          "letter": "A",
          "text": "Developers of the data-driven technology system"
        },
        {
          "letter": "B",
          "text": "Designers of the data-driven technology system"
        },
        {
          "letter": "C",
          "text": "Business managers of the data-driven technology system"
        },
        {
          "letter": "D",
          "text": "Data subjects of the data-driven technology system"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Quy tắc đạo đức của tổ chức áp dụng cho nhân sự nội bộ (lập trình viên, nhà thiết kế, quản lý), không ràng buộc chủ thể dữ liệu bên ngoài (*data subjects* — là đối tượng được bảo vệ) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 165,
      "orig_num": 165,
      "chapter": 1,
      "question": "Which of the following is a benefit of using focus groups over surveys?",
      "options": [
        {
          "letter": "A",
          "text": "They can provide more data through structured information gathering."
        },
        {
          "letter": "B",
          "text": "They are a more scalable option for the collection of information."
        },
        {
          "letter": "C",
          "text": "They are an easier way to collect information from a target audience."
        },
        {
          "letter": "D",
          "text": "They allow for deeper engagement with the target demographic community."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Nhóm thảo luận tập trung (*focus groups*) ít khả năng mở rộng hơn khảo sát nhưng cho phép tương tác sâu hơn (*deeper engagement*) với cộng đồng mục tiêu — [CertNexus CEET](https://wayground.com/admin/quiz/65741af83ddfcc247ac604da/ite302c-9)."
    },
    {
      "id": 166,
      "orig_num": 166,
      "chapter": 1,
      "question": "In organizational ethics, what is \"ethics washing\"?",
      "options": [
        {
          "letter": "A",
          "text": "Performing data audits"
        },
        {
          "letter": "B",
          "text": "Superficial efforts to appear ethical without real action"
        },
        {
          "letter": "C",
          "text": "Encrypting company emails"
        },
        {
          "letter": "D",
          "text": "Applying for ethical certifications"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "*Ethics washing* (\"tẩy trắng đạo đức\") là các nỗ lực mang tính bề nổi/PR nhằm tỏ ra có đạo đức nhưng không đi kèm hành động thực chất — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 167,
      "orig_num": 167,
      "chapter": 1,
      "question": "Which of the following are reasons to design, develop, and deploy a code of ethics within an organization? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "It lets external stakeholders know that you are an ethical company."
        },
        {
          "letter": "B",
          "text": "It compels employees to operate in an ethical and integral manner."
        },
        {
          "letter": "C",
          "text": "It creates consistency in the ethical practices across the organization, rather than patchy implementation of the practices."
        },
        {
          "letter": "D",
          "text": "It prevents regulatory scrutiny of the organization's practices."
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Quy tắc đạo đức tạo sự nhất quán trong thực hành đạo đức toàn tổ chức và truyền tải cam kết đạo đức tới các bên liên quan bên ngoài (nó không thể \"cưỡng ép\" nhân viên cũng không miễn trừ sự giám sát pháp lý) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 168,
      "orig_num": 168,
      "chapter": 1,
      "question": "Which of the following is an important reason to have a policy owner for internal and external ethics policies?",
      "options": [
        {
          "letter": "A",
          "text": "They can help to prevent changes from taking place in the policies over time by justifying their choices."
        },
        {
          "letter": "B",
          "text": "The policy owner will write the policy, relying solely on their personal institutional knowledge."
        },
        {
          "letter": "C",
          "text": "They can help to bring the right internal and external stakeholders together to help draft these ethics policies."
        },
        {
          "letter": "D",
          "text": "It helps to have a single person that can be held accountable in case something goes wrong."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Người chủ sở hữu chính sách (*policy owner*) đóng vai trò điều phối, kết nối đúng các bên liên quan nội bộ và bên ngoài để cùng xây dựng và duy trì chính sách đạo đức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 169,
      "orig_num": 169,
      "chapter": 1,
      "question": "Which of the following is a reason to engage in a comprehensive information gathering phase before drafting your internal and external ethics policies?",
      "options": [
        {
          "letter": "A",
          "text": "It helps to unearth best practices from peers in the industry."
        },
        {
          "letter": "B",
          "text": "It provides examples of possible ethical pitfalls that the organization should avoid."
        },
        {
          "letter": "C",
          "text": "It helps to collect reaffirming evidence for your own ethical beliefs."
        },
        {
          "letter": "D",
          "text": "It saves you effort if you just copy the existing ethics policies from other organizations."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Giai đoạn thu thập thông tin trước khi soạn thảo chính sách đạo đức giúp nhận diện các cạm bẫy đạo đức và thông lệ tốt trong ngành — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/).\nLưu ý: Cả A \"unearth best practices\" và B \"ethical pitfalls\" đều có ích, nhưng trong bộ đề chuẩn CertNexus CEET Course 5, đáp án chuẩn nhấn mạnh học hỏi từ các sai lầm/cạm bẫy đạo đức cần tránh hoặc thực tiễn tốt nhất — đặc biệt B trực tiếp phòng ngừa rủi ro đạo đức; nếu đề yêu cầu chọn 1 đáp án duy nhất, B là lựa chọn mạnh nhất về quản trị rủi ro đạo đức, bên cạnh A."
    },
    {
      "id": 170,
      "orig_num": 170,
      "chapter": 1,
      "question": "Which of the following describe a process of cross-correlation of data? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Discovering new information via inference"
        },
        {
          "letter": "B",
          "text": "Analyzing an individual's emotional stimulus and response patterns"
        },
        {
          "letter": "C",
          "text": "Comparing multiple data points or sets"
        },
        {
          "letter": "D",
          "text": "Comparing people of different demographic groups"
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Tương quan chéo dữ liệu (*cross-correlation*) là việc so sánh nhiều điểm/tập dữ liệu với nhau để phát hiện thông tin mới thông qua suy luận (*inference*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 171,
      "orig_num": 171,
      "chapter": 1,
      "question": "When used in recommendation engines, explainable algorithms can help answer the question of _____",
      "options": [
        {
          "letter": "A",
          "text": "why?"
        },
        {
          "letter": "B",
          "text": "how?"
        },
        {
          "letter": "C",
          "text": "who?"
        },
        {
          "letter": "D",
          "text": "what?"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thuật toán có thể giải thích (*explainable algorithms*) trong hệ gợi ý giúp trả lời câu hỏi *\"Tại sao (why?) mục này lại được đề xuất cho bạn?\"* — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 172,
      "orig_num": 172,
      "chapter": 1,
      "question": "Why is a model that has been overfitted to its training data a source of fairness risk?",
      "options": [
        {
          "letter": "A",
          "text": "Because the model includes too much noise."
        },
        {
          "letter": "B",
          "text": "Because the model is too complex."
        },
        {
          "letter": "C",
          "text": "Because the model won't generalize to the entire population."
        },
        {
          "letter": "D",
          "text": "Because the model has a temporal bias."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Mô hình quá khớp (*overfitted*) ghi nhớ chi tiết/nhiễu của tập huấn luyện và không tổng quát hóa được cho toàn bộ dân số, dẫn đến sai số nặng và bất công với các nhóm ít xuất hiện — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 173,
      "orig_num": 173,
      "chapter": 1,
      "question": "Group outcomes being improved through explainable recommendation systems is an example of using _____ to modify outcomes",
      "options": [
        {
          "letter": "A",
          "text": "government"
        },
        {
          "letter": "B",
          "text": "privacy"
        },
        {
          "letter": "C",
          "text": "competition"
        },
        {
          "letter": "D",
          "text": "game theory"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Cải thiện kết quả tập thể khi điều phối hành vi cá nhân thông qua hệ gợi ý có thể giải thích là ứng dụng của Lý thuyết trò chơi (*Game Theory*) — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 174,
      "orig_num": 174,
      "chapter": 1,
      "question": "Which of the following are likely benefits of having defined organizational policies? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "It supports profitable research innovations and intellectual property."
        },
        {
          "letter": "B",
          "text": "It supports accountability and makes it more explicit."
        },
        {
          "letter": "C",
          "text": "It supports consistency of behavior and unification of culture."
        },
        {
          "letter": "D",
          "text": "It supports improved sales and marketing results."
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Chính sách tổ chức rõ ràng giúp trách nhiệm giải trình trở nên tường minh hơn và tạo sự nhất quán hành vi, thống nhất văn hóa — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 175,
      "orig_num": 175,
      "chapter": 1,
      "question": "What is a key safety consideration for AI systems?",
      "options": [
        {
          "letter": "A",
          "text": "Maximum automation"
        },
        {
          "letter": "B",
          "text": "Fail-safe mechanisms and human oversight"
        },
        {
          "letter": "C",
          "text": "Fastest response times"
        },
        {
          "letter": "D",
          "text": "Lowest operational costs"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Cơ chế an toàn khi gặp lỗi (*fail-safe mechanisms* — như tiêu chuẩn [IEEE 7009](https://standards.ieee.org/sitemap/)) và sự giám sát của con người (*human oversight*) là yêu cầu an toàn cốt lõi của AI."
    },
    {
      "id": 176,
      "orig_num": 176,
      "chapter": 1,
      "question": "A dataset attribute that is not identifiable but constitutes data about the individual that needs to be protected is known as a",
      "options": [
        {
          "letter": "A",
          "text": "explicitly private column"
        },
        {
          "letter": "B",
          "text": "quasi-identifier"
        },
        {
          "letter": "C",
          "text": "non-sensitive column"
        },
        {
          "letter": "D",
          "text": "sensitive column"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong mô hình k-anonymity, cột nhạy cảm (*sensitive column*, ví dụ bệnh án, mức lương) tự nó không trực tiếp định danh nhưng chứa thông tin riêng tư cần bảo vệ — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 177,
      "orig_num": 177,
      "chapter": 1,
      "question": "At which level of differential privacy is the outcome secured from even the people collecting answers?",
      "options": [
        {
          "letter": "A",
          "text": "k-anonymous"
        },
        {
          "letter": "B",
          "text": "global"
        },
        {
          "letter": "C",
          "text": "local"
        },
        {
          "letter": "D",
          "text": "premium"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Quyền riêng tư vi sai cục bộ (*Local Differential Privacy*) thêm nhiễu ngay tại thiết bị/phía người dùng trước khi gửi đi, nên ngay cả bên thu thập dữ liệu cũng không biết câu trả lời thật — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 178,
      "orig_num": 178,
      "chapter": 1,
      "question": "Which of the following elements might be considered moderately affected in an Impact Level 2 Algorithmic Impact Assessment? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "A loss of life resulting from specific circumstances."
        },
        {
          "letter": "B",
          "text": "A brief delay in the conveyance of a commercial transaction."
        },
        {
          "letter": "C",
          "text": "The rights of individuals or communities."
        },
        {
          "letter": "D",
          "text": "The health and well-being of individuals or communities."
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "Công cụ *Algorithmic Impact Assessment (AIA)* của Chính phủ Canada đánh giá tác động (trong đó Mức II là *Moderate impact*) lên 4 lĩnh vực chính, gồm quyền của cá nhân/cộng đồng và sức khỏe, phúc lợi của cá nhân/cộng đồng — [Government of Canada — Algorithmic Impact Assessment](https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/responsible-use-ai/automated-decision-making/algorithmic-impact-assessment.html)."
    },
    {
      "id": 179,
      "orig_num": 179,
      "chapter": 1,
      "question": "What is the primary advantage of radioactive data tracing over past techniques that modify input in order to determine whether or not that input was used in training?",
      "options": [
        {
          "letter": "A",
          "text": "Radioactive data tracing can be used to modify the label."
        },
        {
          "letter": "B",
          "text": "Radioactive data tracing doesn't impact a model's performance."
        },
        {
          "letter": "C",
          "text": "Radioactive data tracing targets language-based input."
        },
        {
          "letter": "D",
          "text": "Radioactive data tracing makes the modification perceptible to human beings."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Kỹ thuật *Radioactive Data* (Sablayrolles et al., Facebook AI Research, ICML 2020) gắn dấu vết cực nhỏ để phát hiện tập dữ liệu có bị dùng huấn luyện mô hình hay không mà không làm suy giảm hiệu năng mô hình (khác với *data poisoning*) — [Meta AI — Radioactive Data](https://ai.meta.com/blog/using-radioactive-data-to-detect-if-a-data-set-was-used-for-training/)."
    },
    {
      "id": 180,
      "orig_num": 180,
      "chapter": 1,
      "question": "SSL, TLS, and SSH are all forms of...",
      "options": [
        {
          "letter": "A",
          "text": "Computer forensics tools"
        },
        {
          "letter": "B",
          "text": "Media codecs"
        },
        {
          "letter": "C",
          "text": "Encryption protocols"
        },
        {
          "letter": "D",
          "text": "Version control systems"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "SSL, TLS và SSH đều là các giao thức mã hóa (*encryption protocols*) bảo vệ dữ liệu truyền qua mạng — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 181,
      "orig_num": 181,
      "chapter": 1,
      "question": "What is the first step in ethical risk analysis?",
      "options": [
        {
          "letter": "A",
          "text": "Implementing solutions immediately"
        },
        {
          "letter": "B",
          "text": "Identifying potential ethical risks"
        },
        {
          "letter": "C",
          "text": "Consulting legal counsel"
        },
        {
          "letter": "D",
          "text": "Measuring financial impact"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Bước đầu tiên trong mọi quy trình phân tích và quản trị rủi ro đạo đức là nhận diện các rủi ro tiềm ẩn (*identifying potential ethical risks*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 182,
      "orig_num": 182,
      "chapter": 1,
      "question": "Which of the following are tasks in the overall risk management process? (Select three)",
      "options": [
        {
          "letter": "A",
          "text": "Elimination"
        },
        {
          "letter": "B",
          "text": "Mitigation"
        },
        {
          "letter": "C",
          "text": "Analysis"
        },
        {
          "letter": "D",
          "text": "Identification"
        }
      ],
      "correct": [
        "B",
        "C",
        "D"
      ],
      "explanation": "Quy trình quản trị rủi ro chuẩn gồm 3 trụ cột: Nhận diện (*Identification*), Phân tích (*Analysis*) và Giảm thiểu (*Mitigation*) — rủi ro hiếm khi có thể \"loại bỏ hoàn toàn\" (*Elimination*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 183,
      "orig_num": 183,
      "chapter": 1,
      "question": "Which of the following benefits can be gained from establishing baseline system behaviors? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Tracking deviance from norms"
        },
        {
          "letter": "B",
          "text": "Optimizing costs of operation"
        },
        {
          "letter": "C",
          "text": "Restoring compromised functionality through a system rollback"
        },
        {
          "letter": "D",
          "text": "Holding employees more accountable"
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Thiết lập hành vi cơ sở (*baseline*) giúp phát hiện sai lệch bất thường so với chuẩn mực (*tracking deviance from norms*) và có mốc chuẩn để khôi phục hệ thống (*rollback*) khi bị xâm phạm — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 184,
      "orig_num": 184,
      "chapter": 1,
      "question": "What does the term \"explainability\" refer to in ethical AI?",
      "options": [
        {
          "letter": "A",
          "text": "How companies report their earnings"
        },
        {
          "letter": "B",
          "text": "How users understand and interpret AI decisions"
        },
        {
          "letter": "C",
          "text": "The programming language used"
        },
        {
          "letter": "D",
          "text": "The data storage method"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Tính có thể giải thích (*explainability*) chỉ mức độ người dùng có thể hiểu và diễn giải lý do đằng sau các quyết định của AI — [Berkman Klein Center — Principled AI](https://cyber.harvard.edu/publication/2020/principled-ai)."
    },
    {
      "id": 185,
      "orig_num": 185,
      "chapter": 1,
      "question": "Which of the following are effective strategies when making statements on social media? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Being honest and up front"
        },
        {
          "letter": "B",
          "text": "Communicating only as needed"
        },
        {
          "letter": "C",
          "text": "Presenting a face of the organization"
        },
        {
          "letter": "D",
          "text": "Focusing on positive feedback"
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Khi phát ngôn trên mạng xã hội, tổ chức cần trung thực, thẳng thắn (*honest and up front*) và thể hiện hình ảnh nhân văn/đại diện rõ ràng của tổ chức (*presenting a face of the organization*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 186,
      "orig_num": 186,
      "chapter": 1,
      "question": "Which of the following are challenges that can arise if you fail to communicate about the social impact of ethical risks (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Decreased corporate revenue"
        },
        {
          "letter": "B",
          "text": "Reduced of brand loyalty"
        },
        {
          "letter": "C",
          "text": "Disenfranchisement"
        },
        {
          "letter": "D",
          "text": "Erosion of rights"
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "Không truyền thông về tác động xã hội của rủi ro đạo đức dẫn đến các hệ quả xã hội nghiêm trọng là sự tước quyền tham gia/bị gạt ra bên lề (*disenfranchisement*) và xói mòn quyền công dân (*erosion of rights*) — còn A, B là hệ quả kinh doanh đối với doanh nghiệp — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 187,
      "orig_num": 187,
      "chapter": 1,
      "question": "Which of the following are useful strategies for communicating ethical risks to the individual? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Ensure individuals understand the specific details of each risk they are affected by"
        },
        {
          "letter": "B",
          "text": "Communicate to individuals proactively rather than reactively"
        },
        {
          "letter": "C",
          "text": "Inform individuals of how they are obligated to mitigate risks to themselves"
        },
        {
          "letter": "D",
          "text": "Ensure individuals feel that they have input into the process"
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Khi truyền thông rủi ro đạo đức tới cá nhân, cần chủ động thông báo sớm (*proactively*) và tạo cơ chế để cá nhân cảm thấy tiếng nói/ý kiến của họ được lắng nghe trong quy trình (*have input into the process*) — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/risk-management/quiz-coursera-quiz-coursera-quiz-coursera/15239745)."
    },
    {
      "id": 188,
      "orig_num": 188,
      "chapter": 1,
      "question": "Which skill is most valuable for ethics professionals in technology?",
      "options": [
        {
          "letter": "A",
          "text": "Pure technical expertise"
        },
        {
          "letter": "B",
          "text": "Ability to translate between technical and ethical domains"
        },
        {
          "letter": "C",
          "text": "Legal knowledge only"
        },
        {
          "letter": "D",
          "text": "Financial analysis skills"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Kỹ năng giá trị nhất của chuyên gia đạo đức công nghệ là cầu nối chuyển ngữ giữa yêu cầu kỹ thuật và nguyên tắc đạo đức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 189,
      "orig_num": 189,
      "chapter": 1,
      "question": "The organization needs to ask itself about any quality control issues it may be having. Which of the following processes is most suitable for asking and answering that question?",
      "options": [
        {
          "letter": "A",
          "text": "Business impact assessment"
        },
        {
          "letter": "B",
          "text": "Lessons learned report"
        },
        {
          "letter": "C",
          "text": "Vulnerability audit"
        },
        {
          "letter": "D",
          "text": "Business continuity plan"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Báo cáo bài học kinh nghiệm (*Lessons learned report*) sau sự cố/dự án là quy trình phù hợp nhất để rà soát các vấn đề kiểm soát chất lượng và cải tiến quy trình — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 190,
      "orig_num": 190,
      "chapter": 1,
      "question": "Which algorithm is typically used for finding patterns in large datasets without pre-assigned labels?",
      "options": [
        {
          "letter": "A",
          "text": "K-means clustering"
        },
        {
          "letter": "B",
          "text": "Linear Regression"
        },
        {
          "letter": "C",
          "text": "Support Vector Machine"
        },
        {
          "letter": "D",
          "text": "Decision Tree"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "*K-means clustering* là thuật toán học không giám sát (*unsupervised learning*) điển hình để phân cụm và tìm mẫu trong dữ liệu không có nhãn (Linear Regression, SVM, Decision Tree đều là học có giám sát) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 191,
      "orig_num": 191,
      "chapter": 1,
      "question": "A predictive model's true positive result can be defined as",
      "options": [
        {
          "letter": "A",
          "text": "the predicted result was negative, and the actual result was negative"
        },
        {
          "letter": "B",
          "text": "the predicted result was negative, and the actual result was positive"
        },
        {
          "letter": "C",
          "text": "the predicted result was positive, and the actual result was positive"
        },
        {
          "letter": "D",
          "text": "the predicted result was positive, and the actual result was negative"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Dương tính thật (*True Positive*) xảy ra khi cả kết quả dự đoán và kết quả thực tế đều là dương tính — [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 192,
      "orig_num": 192,
      "chapter": 1,
      "question": "What's the difference between a basic and complex learning algorithm?",
      "options": [
        {
          "letter": "A",
          "text": "A basic algorithm has a set amount of choices to optimize for, while a complex algorithm is given the freedom to find its own model"
        },
        {
          "letter": "B",
          "text": "A basic algorithm cannot use computer vision, while a complex algorithm can"
        },
        {
          "letter": "C",
          "text": "A basic algorithm cannot process more than 5 steps in a function, while a complex algorithm can process up to 15"
        },
        {
          "letter": "D",
          "text": "A basic algorithm can handle simple inputs like numbers, while a complex algorithm can handle complex inputs like pictures"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thuật toán học cơ bản tối ưu trong một tập hữu hạn lựa chọn định sẵn, còn thuật toán học phức tạp (như học sâu) tự do khám phá và xây dựng mô hình nội tại riêng từ dữ liệu — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 193,
      "orig_num": 193,
      "chapter": 1,
      "question": "Which of the following is a negative consequence of a predictive model used in real life?",
      "options": [
        {
          "letter": "A",
          "text": "A model used by a lab wrongly predicts a person will not be able to pay their credit card"
        },
        {
          "letter": "B",
          "text": "A model used by a lab indicates a person is in danger"
        },
        {
          "letter": "C",
          "text": "A model used by a bank wrongly predicts a person will not be able to pay off a loan"
        },
        {
          "letter": "D",
          "text": "A model used by a bank accurately predicts a person will not be able to pay off a loan"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Mô hình chấm điểm tín dụng của ngân hàng dự đoán sai khiến người có khả năng trả nợ bị từ chối vay vốn là hệ quả tiêu cực điển hình trong thực tế (lỗi sai ngân hàng — không phải \"lab\" cấp thẻ tín dụng) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 194,
      "orig_num": 194,
      "chapter": 1,
      "question": "What is the difference between beneficence and non-maleficence?",
      "options": [
        {
          "letter": "A",
          "text": "Beneficence refers to \"do only good\" and non-maleficence refers to \"do no harm.\""
        },
        {
          "letter": "B",
          "text": "Beneficence is a less important goal for the field of AI than non-maleficence."
        },
        {
          "letter": "C",
          "text": "Beneficence and non-maleficence are quite similar and often interchangeable."
        },
        {
          "letter": "D",
          "text": "Non-maleficence refers only to malevolent artificial general intelligence (AGI), while beneficence can refer to any \"good\" emerging technology."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "*Beneficence* nghĩa là chủ động làm điều tốt/tạo phúc lợi (\"do only good\"), còn *Non-maleficence* nghĩa là không gây hại (\"do no harm\") — [CertNexus CEET Exam Key](https://www.studocu.vn/vn/document/dai-hoc-fpt-ha-noi/ethics-in-it/ite302c-exam-preparation-guide-for-pearson-vue-certification/157748031)."
    },
    {
      "id": 195,
      "orig_num": 195,
      "chapter": 1,
      "question": "What is the black box problem?",
      "options": [
        {
          "letter": "A",
          "text": "When a model is deployed, but researchers are unable to figure out why it's making decisions"
        },
        {
          "letter": "B",
          "text": "The problem created when researchers don't create accurate attributes for a model"
        },
        {
          "letter": "C",
          "text": "The issue of not having enough data to accurately train a model"
        },
        {
          "letter": "D",
          "text": "When a model cannot accurately judge shape or color of objects due to missing data"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Vấn đề hộp đen (*black box problem*) là khi mô hình hoạt động nhưng ngay cả nhà nghiên cứu cũng không hiểu vì sao nó đưa ra quyết định cụ thể đó — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 196,
      "orig_num": 196,
      "chapter": 1,
      "question": "If you are doing an analysis of data to determine which of several small businesses you should purchase to gain the maximum benefit to your overall company finances, what type of analysis are you doing?",
      "options": [
        {
          "letter": "A",
          "text": "Descriptive"
        },
        {
          "letter": "B",
          "text": "Prescriptive"
        },
        {
          "letter": "C",
          "text": "Predictive"
        },
        {
          "letter": "D",
          "text": "Cumulative"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Phân tích đề xuất/chỉ định (*Prescriptive analytics*) đề xuất hành động tối ưu cần thực hiện (nên mua doanh nghiệp nào để tối đa hóa lợi ích) — [CertNexus CEET Exam Key](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l-1/20647078/)."
    },
    {
      "id": 197,
      "orig_num": 197,
      "chapter": 1,
      "question": "Which of the following defines the AI black box problem?",
      "options": [
        {
          "letter": "A",
          "text": "The challenge of understanding the inner workings of opaque systems"
        },
        {
          "letter": "B",
          "text": "Not being able to know how something crashed or failed"
        },
        {
          "letter": "C",
          "text": "Machine intelligence making something illusory, like pulling a rabbit from a hat"
        },
        {
          "letter": "D",
          "text": "A dangerous machine intelligence put in a digital prison"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Định nghĩa chuẩn về vấn đề hộp đen AI: thách thức trong việc hiểu cơ chế vận hành bên trong của các hệ thống mờ đục (*opaque systems*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 198,
      "orig_num": 198,
      "chapter": 1,
      "question": "When building a predictive model, what is the goal of the training phase?",
      "options": [
        {
          "letter": "A",
          "text": "To specify the type of algorithm the model should use and make sure the data is cleaned/formatted"
        },
        {
          "letter": "B",
          "text": "To adjust the model based on a subset of data, optimizing for a lower error rate"
        },
        {
          "letter": "C",
          "text": "To use the model in real-world scenarios, monitoring performance"
        },
        {
          "letter": "D",
          "text": "To adjust training methods from backpropagation to supervised learning to see how that affects outputs"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Giai đoạn huấn luyện (*training phase*) điều chỉnh tham số mô hình trên tập dữ liệu huấn luyện nhằm tối thiểu hóa tỷ lệ sai số (*error rate*) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 199,
      "orig_num": 199,
      "chapter": 1,
      "question": "Which of the following are consequences of saying that someone or something has moral agency? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "The moral agent acts in a morally correct manner."
        },
        {
          "letter": "B",
          "text": "The moral agent can be held responsible for their actions."
        },
        {
          "letter": "C",
          "text": "The moral agent follows a deontological code of ethics."
        },
        {
          "letter": "D",
          "text": "The moral agent is capable of determining right and wrong."
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Chủ thể đạo đức (*moral agent*) là thực thể có năng lực phân biệt đúng–sai (*determining right and wrong*) và do đó có thể bị quy trách nhiệm (*held responsible*) cho hành vi của mình — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 200,
      "orig_num": 200,
      "chapter": 1,
      "question": "What are the benefits of using visual contracts in contract understanding and implementation?",
      "options": [
        {
          "letter": "A",
          "text": "Visual contracts enhance clarity and ensure mutual understanding by using diagrams and visual aids"
        },
        {
          "letter": "B",
          "text": "Visual contracts decrease legal enforceability but simplify the drafting process"
        },
        {
          "letter": "C",
          "text": "Visual contracts eliminate the need for written agreements"
        },
        {
          "letter": "D",
          "text": "Visual contracts increase complexity, making them suitable only for advanced negotiations"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Hợp đồng trực quan (*visual contracts*) dùng sơ đồ và hình ảnh minh họa giúp tăng độ rõ ràng và đảm bảo các bên hiểu đúng điều khoản — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 201,
      "orig_num": 201,
      "chapter": 1,
      "question": "What side effect of learning algorithms creates an ethical dilemma for its users?",
      "options": [
        {
          "letter": "A",
          "text": "Learning algorithms are costly to run, which drives up prices for consumer services"
        },
        {
          "letter": "B",
          "text": "Learning algorithms require large amounts of computing power, which is bad for the environment"
        },
        {
          "letter": "C",
          "text": "Learning algorithms require large datasets, which means storing identifying information about users"
        },
        {
          "letter": "D",
          "text": "Learning algorithms require government regulation, which is bad for software developers"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Các thuật toán học đòi hỏi kho dữ liệu khổng lồ, kéo theo việc thu thập và lưu trữ lượng lớn thông tin định danh người dùng, gây xung đột quyền riêng tư — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 202,
      "orig_num": 202,
      "chapter": 1,
      "question": "What is a defining feature of utilitarianism in ethics?",
      "options": [
        {
          "letter": "A",
          "text": "Focus on cultural values only"
        },
        {
          "letter": "B",
          "text": "Maximizing overall happiness"
        },
        {
          "letter": "C",
          "text": "Punishing immoral actions"
        },
        {
          "letter": "D",
          "text": "Avoiding all risks"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Đặc trưng cốt lõi của chủ nghĩa vị lợi là tối đa hóa tổng hạnh phúc/phúc lợi chung (*maximizing overall happiness*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 203,
      "orig_num": 203,
      "chapter": 1,
      "question": "Which of the following are logical arguments in favor of an organization maintaining compliance? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Reduced time to deployment"
        },
        {
          "letter": "B",
          "text": "Avoidance of reputational damage"
        },
        {
          "letter": "C",
          "text": "Long-term cost savings due to avoiding fines"
        },
        {
          "letter": "D",
          "text": "Reduced costs of development"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Duy trì tuân thủ giúp doanh nghiệp tránh tổn hại danh tiếng và tiết kiệm chi phí dài hạn nhờ tránh các khoản tiền phạt nặng — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 204,
      "orig_num": 204,
      "chapter": 1,
      "question": "How does the \"virtuous cycle\" that benefits Big Tech operate?",
      "options": [
        {
          "letter": "A",
          "text": "Organizations write algorithms with fewer biases, which leads to fairer outcomes."
        },
        {
          "letter": "B",
          "text": "By acting virtuous, the public respects Big Tech more and more."
        },
        {
          "letter": "C",
          "text": "Better classes of customers lead to richer and more refined data for algorithmic systems."
        },
        {
          "letter": "D",
          "text": "Data-driven algorithms improve solutions, leading to new customers, and better data."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Vòng lặp tăng trưởng (*virtuous cycle*) của Big Tech: thuật toán cải thiện sản phẩm → thu hút thêm khách hàng mới → thu về nhiều dữ liệu chất lượng hơn → tiếp tục cải thiện thuật toán — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 205,
      "orig_num": 205,
      "chapter": 1,
      "question": "Which framework emphasizes inclusive and responsible development of AI?",
      "options": [
        {
          "letter": "A",
          "text": "Montreal Declaration"
        },
        {
          "letter": "B",
          "text": "GDPR"
        },
        {
          "letter": "C",
          "text": "ISO 9001"
        },
        {
          "letter": "D",
          "text": "HIPAA"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "*Montréal Declaration for a Responsible Development of Artificial Intelligence* nhấn mạnh phát triển AI có trách nhiệm, bao trùm và phục vụ phúc lợi cộng đồng — [Montreal Declaration for Responsible AI](https://montrealdeclaration-responsibleai.com/the-declaration/)."
    },
    {
      "id": 206,
      "orig_num": 206,
      "chapter": 1,
      "question": "Which of the following is the most important argument in favor of content moderation in online platforms?",
      "options": [
        {
          "letter": "A",
          "text": "It helps uphold freedom of expression for everyone and doesn't give anyone special rights."
        },
        {
          "letter": "B",
          "text": "It prevents the spread of disinformation that can cause harm to vulnerable populations."
        },
        {
          "letter": "C",
          "text": "It prevents the development of monopolies in terms of content creators."
        },
        {
          "letter": "D",
          "text": "It creates adequate incentives for everyone to share their opinions."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Lập luận quan trọng nhất ủng hộ kiểm duyệt nội dung là ngăn chặn thông tin sai lệch (*disinformation*) gây hại cho các nhóm dễ bị tổn thương — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 207,
      "orig_num": 207,
      "chapter": 1,
      "question": "If we know one group's worthiness score has been artificially inflated, one solution for fairness is to",
      "options": [
        {
          "letter": "A",
          "text": "creating separate decision thresholds for each group"
        },
        {
          "letter": "B",
          "text": "remove that group from the dataset"
        },
        {
          "letter": "C",
          "text": "balance the error rate by prioritizing the other group"
        },
        {
          "letter": "D",
          "text": "Add the inflation to the other data"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Khi điểm đánh giá của một nhóm bị thổi phồng giả tạo, giải pháp hậu xử lý để khôi phục công bằng là thiết lập ngưỡng quyết định riêng (*separate decision thresholds*) cho từng nhóm — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 208,
      "orig_num": 208,
      "chapter": 1,
      "question": "What is the purpose of ethics-by-design in technology?",
      "options": [
        {
          "letter": "A",
          "text": "To promote marketing goals"
        },
        {
          "letter": "B",
          "text": "To embed ethical principles from the start"
        },
        {
          "letter": "C",
          "text": "To allow faster deployment"
        },
        {
          "letter": "D",
          "text": "To bypass legal requirements"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "*Ethics-by-design* tích hợp các nguyên tắc đạo đức ngay từ giai đoạn thiết kế ban đầu thay vì vá lỗi về sau — [IEEE 7000-2021](https://standards.ieee.org/sitemap/)."
    },
    {
      "id": 209,
      "orig_num": 209,
      "chapter": 1,
      "question": "Which of the following ethical considerations should have priority in an emergency situation like the use of contact-tracing solutions during a pandemic? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Privacy"
        },
        {
          "letter": "B",
          "text": "Accountability"
        },
        {
          "letter": "C",
          "text": "Explainability"
        },
        {
          "letter": "D",
          "text": "Bias"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Trong tình huống khẩn cấp như ứng dụng truy vết tiếp xúc dịch bệnh, hai ưu tiên đạo đức hàng đầu là Quyền riêng tư (*Privacy*) và Trách nhiệm giải trình (*Accountability*) để tránh lạm dụng giám sát — [CertNexus CEET Exam Key](https://www.docsity.com/en/docs/ite302c-exam-20242025-with-100percent-accurate-solutions/11689030/)."
    },
    {
      "id": 210,
      "orig_num": 210,
      "chapter": 1,
      "question": "Which of the following is a reason to periodically update a code of ethics document?",
      "options": [
        {
          "letter": "A",
          "text": "It allows you to capture the evolving nature of the ethical risks of the product or service that you are developing."
        },
        {
          "letter": "B",
          "text": "It signals that you care about ethics to internal and external stakeholders."
        },
        {
          "letter": "C",
          "text": "It reinforces the presence of the code of ethics in the minds of the employees."
        },
        {
          "letter": "D",
          "text": "It is a fiduciary and regulatory responsibility for the organization to do so."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Cập nhật định kỳ quy tắc đạo đức giúp phản ánh kịp thời các rủi ro đạo đức mới phát sinh khi công nghệ và sản phẩm tiến hóa — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 211,
      "orig_num": 211,
      "chapter": 1,
      "question": "Is an open door policy equivalent to ensuring employee voice?",
      "options": [
        {
          "letter": "A",
          "text": "No, because an open door policy is the opposite of employee voice."
        },
        {
          "letter": "B",
          "text": "Yes, because both allow employees to speak up."
        },
        {
          "letter": "C",
          "text": "Yes, because an open door policy is essential for employee voice."
        },
        {
          "letter": "D",
          "text": "No, because an open door policy does not ensure employees feel heard."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Chính sách \"cửa mở\" (*open door policy*) chỉ nói lãnh đạo sẵn sàng lắng nghe nhưng không đảm bảo nhân viên thực sự cảm thấy tiếng nói của họ được tiếp thu và chuyển thành hành động — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 212,
      "orig_num": 212,
      "chapter": 1,
      "question": "Which of the following is an important reason for continually refreshing an organization's internal and external ethics policies?",
      "options": [
        {
          "letter": "A",
          "text": "It helps internal stakeholders justify the release of new product features or service upgrades."
        },
        {
          "letter": "B",
          "text": "It helps maintain alignment of the policies with the cultural and contextual values of the organization's employees."
        },
        {
          "letter": "C",
          "text": "It helps maintain alignment with the emergent risks and changing ethical posture of the products and services of the organization."
        },
        {
          "letter": "D",
          "text": "It helps demonstrate to senior management that work is being done on the internal and external ethics policies."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Làm mới chính sách đạo đức liên tục giúp tổ chức theo kịp các rủi ro mới nổi (*emergent risks*) và bối cảnh đạo đức thay đổi của sản phẩm/dịch vụ — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 213,
      "orig_num": 213,
      "chapter": 1,
      "question": "Which of the following describes change management?",
      "options": [
        {
          "letter": "A",
          "text": "A collective term used to describe how employees are able to voice their concerns to facilitate change in their organization."
        },
        {
          "letter": "B",
          "text": "A collective term for all approaches to prepare, support, and help individuals, teams, and organizations in fostering an ethical organizational culture."
        },
        {
          "letter": "C",
          "text": "A collective term for all approaches to prepare, support, and help individuals, teams, and organizations in making organizational change."
        },
        {
          "letter": "D",
          "text": "A collective term used to explain how organizations facilitate change in a product after receiving negative feedback."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Định nghĩa chuẩn của quản trị sự thay đổi (*change management*): tập hợp các phương pháp chuẩn bị, hỗ trợ và giúp đỡ cá nhân, đội nhóm và tổ chức thực hiện sự chuyển đổi tổ chức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 214,
      "orig_num": 214,
      "chapter": 1,
      "question": "Which of the following principle sets are important for the creation of open data that is widely utilized?",
      "options": [
        {
          "letter": "A",
          "text": "ISO 27017"
        },
        {
          "letter": "B",
          "text": "FAIR"
        },
        {
          "letter": "C",
          "text": "ISO 27001"
        },
        {
          "letter": "D",
          "text": "FATE"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Bộ nguyên tắc **FAIR** (*Findable, Accessible, Interoperable, Reusable*) là chuẩn quốc tế cho việc xây dựng dữ liệu mở/dữ liệu khoa học có thể khai thác rộng rãi — [GO FAIR Foundation](https://gofair.kr/en/about/fair-principles/)."
    },
    {
      "id": 215,
      "orig_num": 215,
      "chapter": 1,
      "question": "What is the significance of an ethics board in a data-driven organization?",
      "options": [
        {
          "letter": "A",
          "text": "To oversee ethical guidelines and ensure accountability"
        },
        {
          "letter": "B",
          "text": "To maximize data usage for profit"
        },
        {
          "letter": "C",
          "text": "To eliminate personal biases in decision-making"
        },
        {
          "letter": "D",
          "text": "To streamline organizational processes"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Hội đồng đạo đức giám sát việc tuân thủ hướng dẫn đạo đức và đảm bảo trách nhiệm giải trình trong toàn tổ chức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 216,
      "orig_num": 216,
      "chapter": 1,
      "question": "How can leaders encourage ethical decision-making in teams?",
      "options": [
        {
          "letter": "A",
          "text": "Withhold information"
        },
        {
          "letter": "B",
          "text": "Reward blind obedience"
        },
        {
          "letter": "C",
          "text": "Provide clear ethical guidance and discussion forums"
        },
        {
          "letter": "D",
          "text": "Focus only on financial KPIs"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Cung cấp hướng dẫn đạo đức rõ ràng và tạo diễn đàn thảo luận an toàn giúp đội ngũ mạnh dạn trao đổi và ra quyết định đúng đắn — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 217,
      "orig_num": 217,
      "chapter": 1,
      "question": "Which of the following is an explainability risk of self-learning models?",
      "options": [
        {
          "letter": "A",
          "text": "Self-learning models can corrupt data or otherwise make it unreadable."
        },
        {
          "letter": "B",
          "text": "Self-learning models may introduce new data you're unaware of."
        },
        {
          "letter": "C",
          "text": "Self-learning models are black boxes whose decisions cannot be understood."
        },
        {
          "letter": "D",
          "text": "Self-learning models are unable to generate decisions as output."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Mô hình tự học phức tạp hoạt động như hộp đen (*black boxes*), khiến con người không thể lý giải cách chúng đi đến quyết định — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 218,
      "orig_num": 218,
      "chapter": 1,
      "question": "Which of the following are desired qualities when choosing a spokesperson for your organization? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Articulate when communicating important details"
        },
        {
          "letter": "B",
          "text": "Patient when addressing tough questions or concerns"
        },
        {
          "letter": "C",
          "text": "Lighthearted when dealing with serious topics"
        },
        {
          "letter": "D",
          "text": "Defensive when challenged with difficult situations"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Người phát ngôn hiệu quả cần truyền đạt mạch lạc (*articulate*) các chi tiết quan trọng và kiên nhẫn (*patient*) khi đối mặt câu hỏi hóc búa (không đùa cợt hay tỏ thái độ phòng thủ) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 219,
      "orig_num": 219,
      "chapter": 1,
      "question": "Which of the following describe how adopting ethical practices can be a strategic differentiator? (Select three)",
      "options": [
        {
          "letter": "A",
          "text": "It will build customer trust."
        },
        {
          "letter": "B",
          "text": "It will support the development of strategic partnerships."
        },
        {
          "letter": "C",
          "text": "It will ensure you comply with regulations."
        },
        {
          "letter": "D",
          "text": "It will encourage applicants to apply for your company."
        }
      ],
      "correct": [
        "A",
        "B",
        "D"
      ],
      "explanation": "Thực hành đạo đức tạo lợi thế cạnh tranh chiến lược nhờ xây dựng niềm tin khách hàng, thúc đẩy quan hệ đối tác chiến lược và thu hút nhân tài (còn tuân thủ quy định C chỉ là yêu cầu tối thiểu, không tự động tạo khác biệt chiến lược) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 220,
      "orig_num": 220,
      "chapter": 1,
      "question": "How can you identify potential areas of concern for ethical practices when developing a code of ethics? (Select three).",
      "options": [
        {
          "letter": "A",
          "text": "Rely on the requirements of government regulations."
        },
        {
          "letter": "B",
          "text": "Obtain feedback from stakeholder focus groups."
        },
        {
          "letter": "C",
          "text": "Research similar organization's ethical mistakes and concerns."
        },
        {
          "letter": "D",
          "text": "Identify prior issues with your product or service."
        }
      ],
      "correct": [
        "B",
        "C",
        "D"
      ],
      "explanation": "Nhận diện vấn đề đạo đức cần dựa vào phản hồi nhóm trọng tâm (focus groups), nghiên cứu sai lầm của tổ chức tương đồng và rà soát sự cố quá khứ của chính sản phẩm/dịch vụ (không chỉ ỷ lại vào quy định pháp luật tối thiểu A) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 221,
      "orig_num": 221,
      "chapter": 1,
      "question": "Which of the following describes the purpose of a STEEPV analysis?",
      "options": [
        {
          "letter": "A",
          "text": "To perform a strategic analysis of user needs and behaviors."
        },
        {
          "letter": "B",
          "text": "To perform a strategic analysis of how external environments impact business operations."
        },
        {
          "letter": "C",
          "text": "To perform a strategic analysis of how internal office politics impact business operations."
        },
        {
          "letter": "D",
          "text": "To perform a strategic analysis of how bias can manifest in AI products."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Phân tích **STEEPV** (*Social, Technological, Economic, Environmental, Political, Values*) đánh giá chiến lược các yếu tố môi trường bên ngoài tác động đến hoạt động doanh nghiệp — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 222,
      "orig_num": 222,
      "chapter": 1,
      "question": "Which of the following is NOT a common consideration when looking at the major ethical frameworks?",
      "options": [
        {
          "letter": "A",
          "text": "Humanity"
        },
        {
          "letter": "B",
          "text": "Privacy"
        },
        {
          "letter": "C",
          "text": "Security"
        },
        {
          "letter": "D",
          "text": "Transparency"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong các khảo sát tổng hợp khung đạo đức AI lớn ([Berkman Klein Center 2020](https://cyber.harvard.edu/publication/2020/principled-ai) và [Jobin et al. 2019](https://www.chapterpal.com/s/ry6usr0g/the-global-landscape-of-ai-ethics-guidelines)), *Privacy*, *Security* và *Transparency* là các trụ cột phổ biến nhất, còn *Humanity* không phải tên nhóm nguyên tắc tiêu chuẩn."
    },
    {
      "id": 223,
      "orig_num": 223,
      "chapter": 1,
      "question": "Which of the following are requirements set forth by the Biometric Information Privacy Act (BIPA)? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Organizations cannot transmit biometric data across an unsecured network like the Internet."
        },
        {
          "letter": "B",
          "text": "Organizations must obtain consent from individuals regarding the collection and use of biometric data."
        },
        {
          "letter": "C",
          "text": "Organizations must destroy biometric data in a timely fashion."
        },
        {
          "letter": "D",
          "text": "Organizations must store biometric data in local, on-premises databases."
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Luật BIPA bang Illinois (Mỹ) bắt buộc tổ chức phải có sự đồng ý bằng văn bản trước khi thu thập/sử dụng dữ liệu sinh trắc học và phải công bố lịch trình tiêu hủy dữ liệu kịp thời — [BIPA Overview — Illinois Biometric Information Privacy Act](https://www.employmentlawworldview.com/seventh-circuit-addresses-biometric-information-privacy-act-bipa-damage-accrual/)."
    },
    {
      "id": 224,
      "orig_num": 224,
      "chapter": 1,
      "question": "Which school of philosophical thought primarily advocates for the greatest good for the greatest amount of people?",
      "options": [
        {
          "letter": "A",
          "text": "Kantian ethics"
        },
        {
          "letter": "B",
          "text": "Utilitarianism"
        },
        {
          "letter": "C",
          "text": "Deontology"
        },
        {
          "letter": "D",
          "text": "Virtue ethics"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Chủ nghĩa vị lợi (*Utilitarianism*) chủ trương hành động đạo đức nhất là hành động tạo ra lợi ích lớn nhất cho số lượng người nhiều nhất — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 225,
      "orig_num": 225,
      "chapter": 1,
      "question": "To measure a predictive model's accuracy, you",
      "options": [
        {
          "letter": "A",
          "text": "divide the number of predictions by the total dataset"
        },
        {
          "letter": "B",
          "text": "measure the ratio of the model's error curve"
        },
        {
          "letter": "C",
          "text": "multiply the number of total predictions by the percentage of correct predictions"
        },
        {
          "letter": "D",
          "text": "divide the number of correct predictions by the total number of predictions"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Công thức chuẩn của độ chính xác: Accuracy = (Số dự đoán đúng) / (Tổng số dự đoán) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/ki-3-ai-ite303c-exam-questions-and-answers-with-verified-solutions-2025/14507077/)."
    },
    {
      "id": 226,
      "orig_num": 226,
      "chapter": 1,
      "question": "Which of the following is a best practice when participating in media inquiries?",
      "options": [
        {
          "letter": "A",
          "text": "Only agree to speak to media outlets that are favorable to your organization"
        },
        {
          "letter": "B",
          "text": "Get your message out as quickly as possible"
        },
        {
          "letter": "C",
          "text": "Divulge only the information that you are required to by law"
        },
        {
          "letter": "D",
          "text": "Ensure your message is consistent"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Đảm bảo thông điệp nhất quán (*consistent*) xuyên suốt mọi phát ngôn là nguyên tắc vàng khi trả lời báo chí — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/risk-management/quiz-coursera-quiz-coursera-quiz-coursera/15239745)."
    },
    {
      "id": 227,
      "orig_num": 227,
      "chapter": 1,
      "question": "Fairness is best defined as just treatment without _________",
      "options": [
        {
          "letter": "A",
          "text": "prejudice and favoritism"
        },
        {
          "letter": "B",
          "text": "discrimination and prejudice"
        },
        {
          "letter": "C",
          "text": "bias and contempt"
        },
        {
          "letter": "D",
          "text": "favoritism or discrimination"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Định nghĩa từ điển và giáo trình đạo đức AI: công bằng (*fairness*) là sự đối xử công chính không thiên vị hay phân biệt đối xử (*without favoritism or discrimination*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 228,
      "orig_num": 228,
      "chapter": 1,
      "question": "GDPR states that “Personal data shall be adequate, relevant and ______ in relation to the purpose or purposes for which they are processed.”",
      "options": [
        {
          "letter": "A",
          "text": "thoroughly vetted"
        },
        {
          "letter": "B",
          "text": "not excessive"
        },
        {
          "letter": "C",
          "text": "highly specified"
        },
        {
          "letter": "D",
          "text": "broadly applicable"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Điều 5(1)(c) GDPR về nguyên tắc tối thiểu hóa dữ liệu quy định dữ liệu cá nhân phải đầy đủ, phù hợp và giới hạn ở mức cần thiết / không dư thừa (*limited to what is necessary / not excessive*) — [GDPR Article 5](https://www.strac.io/blog/gdpr-data-minimization) và [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 229,
      "orig_num": 229,
      "chapter": 1,
      "question": "What is the fundamental attribution error?",
      "options": [
        {
          "letter": "A",
          "text": "When you incorrectly assume a cause and effect relationship for two correlated variables."
        },
        {
          "letter": "B",
          "text": "When you believe your chances of experiencing something negative are lower and your chances of experiencing something positive are higher than others."
        },
        {
          "letter": "C",
          "text": "When you believe your ideas are normal and that the majority of people agree with you."
        },
        {
          "letter": "D",
          "text": "When you say your bad behavior is caused by the situation, but when other people display the same bad behavior, it is caused by a personality trait."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Lỗi quy kết cơ bản (*fundamental attribution error*): ta quy hành vi xấu của bản thân do hoàn cảnh, nhưng lại quy hành vi tương tự của người khác do bản chất/tính cách của họ — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 230,
      "orig_num": 230,
      "chapter": 1,
      "question": "What is the purpose of what-if scenario planning sessions?",
      "options": [
        {
          "letter": "A",
          "text": "The purpose of what-if scenario planning sessions is to think critically about the tradeoffs between company values and business needs so you can decide how to proceed."
        },
        {
          "letter": "B",
          "text": "The purpose of what-if scenario planning sessions is to think critically about the mistakes so you can identify what should do after your company has an ethical violation."
        },
        {
          "letter": "C",
          "text": "The purpose of what-if scenario planning sessions is to think critically about potential worst-case scenarios so you can decide whether or not to proceed with a project."
        },
        {
          "letter": "D",
          "text": "The purpose of what-if scenario planning sessions is to think critically about potential best-case scenarios so you can decide whether or not to proceed with a project."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Các phiên lập kế hoạch kịch bản giả định (*what-if scenario planning*) giúp nhóm tư duy phản biện về những kịch bản xấu nhất tiềm ẩn để quyết định có nên triển khai dự án hay không và chuẩn bị phương án phòng ngừa — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 231,
      "orig_num": 231,
      "chapter": 1,
      "question": "Which of the following describes ethics washing?",
      "options": [
        {
          "letter": "A",
          "text": "No attempt is made towards genuine ethical action."
        },
        {
          "letter": "B",
          "text": "Superficial promises are replaced by genuine ethical action."
        },
        {
          "letter": "C",
          "text": "Genuine ethical action is used to wash over previous mistakes."
        },
        {
          "letter": "D",
          "text": "Genuine ethical action gets replaced by superficial promises."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "*Ethics washing* là hiện tượng các hành động đạo đức thực chất bị thay thế bằng những lời hứa hẹn sáo rỗng, bề nổi — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 232,
      "orig_num": 232,
      "chapter": 1,
      "question": "Why is it important to include stakeholders from diverse areas of business when identifying risk?",
      "options": [
        {
          "letter": "A",
          "text": "It is a legal requirement in many jurisdictions."
        },
        {
          "letter": "B",
          "text": "It includes more perspectives, which can lead to better risk identification."
        },
        {
          "letter": "C",
          "text": "It gives you an opportunity to identify people as risk."
        },
        {
          "letter": "D",
          "text": "It gives you an opportunity to identify technology as risk."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Sự tham gia của các bên liên quan từ nhiều bộ phận đa dạng mang lại nhiều góc nhìn hơn, giúp nhận diện rủi ro toàn diện hơn — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 233,
      "orig_num": 233,
      "chapter": 1,
      "question": "An adversarial model relies on using _________ to observe different outputs",
      "options": [
        {
          "letter": "A",
          "text": "perturbed inputs"
        },
        {
          "letter": "B",
          "text": "sensitive columns"
        },
        {
          "letter": "C",
          "text": "algorithm detection"
        },
        {
          "letter": "D",
          "text": "pressure inputs"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Mô hình đối nghịch (*adversarial model*) cố ý tạo các đầu vào bị nhiễu nhẹ (*perturbed inputs*) để quan sát sự thay đổi bất thường ở đầu ra — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 234,
      "orig_num": 234,
      "chapter": 1,
      "question": "Which of the following are likely examples of a leverageable third party data-driven or data-related product? (Select two.)",
      "options": [
        {
          "letter": "A",
          "text": "Data annotation and augmentation tools"
        },
        {
          "letter": "B",
          "text": "Management oversight"
        },
        {
          "letter": "C",
          "text": "Product design lifecycle"
        },
        {
          "letter": "D",
          "text": "Compiled models"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Các sản phẩm/dịch vụ dữ liệu bên thứ ba có thể tận dụng trong hệ sinh thái ML gồm công cụ gán nhãn/tăng cường dữ liệu (*data annotation and augmentation tools*) và mô hình đã biên dịch/huấn luyện sẵn (*compiled models*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 235,
      "orig_num": 235,
      "chapter": 1,
      "question": "Which of the following describes the purpose of a business impact assessment (BIA)?",
      "options": [
        {
          "letter": "A",
          "text": "It helps you predict business interruptions and develop recovery strategies."
        },
        {
          "letter": "B",
          "text": "It helps you identify what risks you can accept or transfer to third party."
        },
        {
          "letter": "C",
          "text": "It help you evaluate how a product or service could fail to apply ethical values to a society."
        },
        {
          "letter": "D",
          "text": "It helps you identify what risks you can accept or transfer to your customers."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đánh giá tác động kinh doanh (BIA) giúp dự báo các gián đoạn hoạt động kinh doanh và xây dựng chiến lược phục hồi — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 236,
      "orig_num": 236,
      "chapter": 1,
      "question": "What does “ethics by design” mean?",
      "options": [
        {
          "letter": "A",
          "text": "A reference to one of the tenets of engineering activism."
        },
        {
          "letter": "B",
          "text": "An approach in which ethics is considered from the initial design stage."
        },
        {
          "letter": "C",
          "text": "A creative design approach as the focus for ethics."
        },
        {
          "letter": "D",
          "text": "A reference to the framework set forth by IEEE's Ethically Aligned Design."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "*Ethics by design* là cách tiếp cận đưa các cân nhắc đạo đức vào ngay từ giai đoạn thiết kế ban đầu của hệ thống — [IEEE 7000-2021](https://standards.ieee.org/sitemap/)."
    },
    {
      "id": 237,
      "orig_num": 237,
      "chapter": 1,
      "question": "A ________ model can still be unfair even though it won't explicitly know which groups are being inputted into the system",
      "options": [
        {
          "letter": "A",
          "text": "biased training"
        },
        {
          "letter": "B",
          "text": "blind attribute"
        },
        {
          "letter": "C",
          "text": "single attribute"
        },
        {
          "letter": "D",
          "text": "false-negative optimized"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Mô hình \"mù thuộc tính\" (*blind attribute* — tức loại bỏ biến nhạy cảm như chủng tộc/giới tính khỏi đầu vào) vẫn có thể bất công vì các biến thay thế (*proxy variables* như mã bưu chính) tương quan mạnh với thuộc tính nhạy cảm — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 238,
      "orig_num": 238,
      "chapter": 1,
      "question": "A state where resources cannot be reallocated to make one individual better off without making at least one individual worse off is known as a",
      "options": [
        {
          "letter": "A",
          "text": "prisoner's dilemma"
        },
        {
          "letter": "B",
          "text": "boron letter"
        },
        {
          "letter": "C",
          "text": "pareto efficiency"
        },
        {
          "letter": "D",
          "text": "aggregate curve"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Định nghĩa chuẩn trong kinh tế học và đánh đổi công bằng–chính xác của AI: hiệu quả Pareto (*Pareto efficiency*) — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/ite303c-exam-questions-and-answers-with-verified-solutions-gojarxriz9/14507050/)."
    },
    {
      "id": 239,
      "orig_num": 239,
      "chapter": 1,
      "question": "What is a likely outcome for a weather app using a learning algorithm to figure out where to put their future weather stations?",
      "options": [
        {
          "letter": "A",
          "text": "Accessing weather forecasts from local broadcasts"
        },
        {
          "letter": "B",
          "text": "Storing data in an AWS instance with all weather stations in the country"
        },
        {
          "letter": "C",
          "text": "Collecting weather data every time the app is opened, knowing the temperature where the app is being used"
        },
        {
          "letter": "D",
          "text": "Collecting location data every time the app is opened, potentially learning where a user lives, works, etc."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Hệ quả ngoài ý muốn về quyền riêng tư của việc thu thập vị trí liên tục mỗi khi mở ứng dụng là thuật toán có thể suy ra nơi ở, nơi làm việc và lịch trình cá nhân của người dùng — [ITE303c/ITE302c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 240,
      "orig_num": 240,
      "chapter": 1,
      "question": "Why is suspicion a pitfall in communicating ethical risks to society?",
      "options": [
        {
          "letter": "A",
          "text": "Suspicion involves fear of some technology that is not completely known."
        },
        {
          "letter": "B",
          "text": "Suspicion leads to aggressive rejection of a technology."
        },
        {
          "letter": "C",
          "text": "Suspicion makes it impossible to convince people of the benefits of technology."
        },
        {
          "letter": "D",
          "text": "Suspicion leads to use technologies ineffective."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong truyền thông rủi ro tới xã hội, sự nghi ngờ (*suspicion*) bắt nguồn từ nỗi sợ hãi trước công nghệ mà công chúng chưa hiểu rõ hoàn toàn — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 241,
      "orig_num": 241,
      "chapter": 1,
      "question": "Your organization has developed an AI system that recommends treatments for hospital patients. Some questions have been raised about the ethics of how these treatments are determined. What applied ethics domain do these concerns fall under?",
      "options": [
        {
          "letter": "A",
          "text": "Bioethics"
        },
        {
          "letter": "B",
          "text": "Engineering ethics"
        },
        {
          "letter": "C",
          "text": "Business ethics"
        },
        {
          "letter": "D",
          "text": "Environmental ethics"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Các vấn đề đạo đức liên quan đến điều trị y tế, sức khỏe và bệnh nhân thuộc lĩnh vực Đạo đức sinh học/Y đức (*Bioethics*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 242,
      "orig_num": 242,
      "chapter": 1,
      "question": "How to you create an ethical organizational culture?",
      "options": [
        {
          "letter": "A",
          "text": "Transparency about company values."
        },
        {
          "letter": "B",
          "text": "Top-down communication about company values."
        },
        {
          "letter": "C",
          "text": "Button-up communication about company values."
        },
        {
          "letter": "D",
          "text": "Having documents that describe the company's values."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Minh bạch về hệ giá trị của công ty (thay vì chỉ viết ra tài liệu hay ra lệnh một chiều) là nền tảng kiến tạo văn hóa đạo đức tổ chức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 243,
      "orig_num": 243,
      "chapter": 1,
      "question": "Which of the following statements accurately describes the philosophical concept of predeterminism?",
      "options": [
        {
          "letter": "A",
          "text": "All future events are determined by preceding events, as in a chain, but human beings may still be able to interfere with this chain of events."
        },
        {
          "letter": "B",
          "text": "All events, past, present, and future, are determined in advance."
        },
        {
          "letter": "C",
          "text": "Human beings are able to make choices whose outcomes are not already determined."
        },
        {
          "letter": "D",
          "text": "All events are predestined to happen by a supernatural force."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Tiền định luận (*Predeterminism*) cho rằng mọi sự kiện trong quá khứ, hiện tại và tương lai đều đã được định đoạt từ trước — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 244,
      "orig_num": 244,
      "chapter": 1,
      "question": "How can a visual contract be easier to understand than a written contract?",
      "options": [
        {
          "letter": "A",
          "text": "The use of pictures is more accessible to all people, whereas a written contract may be difficult for someone with a reading disability to understand"
        },
        {
          "letter": "B",
          "text": "The use of pictures explains the contract in greater detail than a written contract, making it easier for anyone to understand the particulars."
        },
        {
          "letter": "C",
          "text": "The use of pictures with simple text makes it easier for the layperson to understand the details of a contract."
        },
        {
          "letter": "D",
          "text": "The use of pictures without any text makes it easier for most people to comprehend the details of a contract."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Hợp đồng trực quan kết hợp hình ảnh minh họa cùng văn bản đơn giản (*pictures with simple text*) giúp người không chuyên luật (*layperson*) nắm rõ chi tiết điều khoản dễ dàng hơn — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 245,
      "orig_num": 245,
      "chapter": 1,
      "question": "What does the acronym SIEM stand for in a cybersecurity context?",
      "options": [
        {
          "letter": "A",
          "text": "Selective information extrapolation methods"
        },
        {
          "letter": "B",
          "text": "Social, interpersonal, empathic, mental"
        },
        {
          "letter": "C",
          "text": "Security information and event management"
        },
        {
          "letter": "D",
          "text": "Serial input to externalized modulation"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**SIEM** là viết tắt chuẩn quốc tế của *Security Information and Event Management* (Quản lý thông tin và sự kiện bảo mật) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 246,
      "orig_num": 246,
      "chapter": 1,
      "question": "Which of the following is a good example of a feedback loop in machine learning?",
      "options": [
        {
          "letter": "A",
          "text": "A shopping app surfaces new items to buy, which is based on dataset from customers fitting a similar profile. When you buy, you go into that dataset"
        },
        {
          "letter": "B",
          "text": "A shopping app tracks your purchases, and recommends new things to buy"
        },
        {
          "letter": "C",
          "text": "A social media site tracks engagement, uses an algorithm to surface posts you're likely to engage with, which then goes back into the algorithm"
        },
        {
          "letter": "D",
          "text": "A social media site surfaces controversial posts, which make users more angry and lead to more angry posts on the network"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Vòng phản hồi (*feedback loop*) xảy ra khi đầu ra của thuật toán (bài đăng được đề xuất) định hình hành vi người dùng (tương tác), và dữ liệu tương tác mới đó lại quay ngược vào huấn luyện chính thuật toán — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 247,
      "orig_num": 247,
      "chapter": 1,
      "question": "How can the human resources department help build an ethical organizational culture?",
      "options": [
        {
          "letter": "A",
          "text": "Hiring candidates based on their technical skills."
        },
        {
          "letter": "B",
          "text": "Hiring candidates based on their culture fit."
        },
        {
          "letter": "C",
          "text": "Hiring candidates based on their leadership skills."
        },
        {
          "letter": "D",
          "text": "Hiring candidates based on their soft skills."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Bộ phận nhân sự (HR) góp phần xây dựng văn hóa đạo đức bằng cách tuyển dụng ứng viên phù hợp với giá trị và văn hóa đạo đức của tổ chức (*culture fit*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 248,
      "orig_num": 248,
      "chapter": 1,
      "question": "A fact of learning algorithms is that",
      "options": [
        {
          "letter": "A",
          "text": "even if you haven't shared an direct datapoint about yourself, with enough related datapoints the algorithm can make an educated guess with alarming accuracy"
        },
        {
          "letter": "B",
          "text": "just because they are capable of improving outputs, they don’t need more inputs"
        },
        {
          "letter": "C",
          "text": "they only learn when given small amounts of data, and without the proper training sample, the results can be wildly inaccurate"
        },
        {
          "letter": "D",
          "text": "they cannot make predictions with current technology"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Ngay cả khi người dùng không chia sẻ trực tiếp một thuộc tính, thuật toán học máy vẫn có thể suy luận nó với độ chính xác đáng kinh ngạc từ đủ nhiều điểm dữ liệu liên quan — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 249,
      "orig_num": 249,
      "chapter": 1,
      "question": "What does it mean to say that human rights are inalienable? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Inalienable rights are inherent in all human beings."
        },
        {
          "letter": "B",
          "text": "Inalienable rights are derived from tradition."
        },
        {
          "letter": "C",
          "text": "Inalienable rights are conditional."
        },
        {
          "letter": "D",
          "text": "Inalienable rights cannot be taken away except in extreme circumstances."
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Quyền bất khả xâm phạm (*inalienable rights* theo Tuyên ngôn Quốc tế Nhân quyền) là quyền vốn có của mọi con người và không thể bị tước bỏ ngoại trừ các hoàn cảnh đặc biệt theo quy trình pháp lý nghiêm ngặt — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 250,
      "orig_num": 250,
      "chapter": 1,
      "question": "Which of the following principles are most commonly cited in AI-based ethical frameworks?",
      "options": [
        {
          "letter": "A",
          "text": "Transparency and explainability"
        },
        {
          "letter": "B",
          "text": "Happiness and spiritual contentment"
        },
        {
          "letter": "C",
          "text": "Human control and autonomy"
        },
        {
          "letter": "D",
          "text": "Fairness and non-discrimination"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "[Jobin et al. (2019)](https://www.chapterpal.com/s/ry6usr0g/the-global-landscape-of-ai-ethics-guidelines) xếp Transparency đứng đầu toàn cầu.\nLưu ý: Cả A và D đều thuộc top nguyên tắc phổ biến nhất — trong nghiên cứu [Jobin et al. (2019)](https://www.chapterpal.com/s/ry6usr0g/the-global-landscape-of-ai-ethics-guidelines), **Transparency** đứng số 1 với 73/84 tài liệu = 86,9%, vượt trên Fairness 68/84 = 81,0%. Trong [Berkman Klein Center (2020)](https://cyber.harvard.edu/publication/2020/principled-ai), Fairness đạt 100% và Transparency đạt 94%. Theo đề chuẩn CertNexus CEET chọn 1 đáp án, **A. Transparency and explainability** là đáp án phổ biến nhất được trích dẫn."
    },
    {
      "id": 251,
      "orig_num": 251,
      "chapter": 1,
      "question": "Which of the following is a valid reason for tracking the number and severity of an organization's ethical violations?",
      "options": [
        {
          "letter": "A",
          "text": "It can replace the need for refreshing the internal and external ethics policies."
        },
        {
          "letter": "B",
          "text": "It can dissuade end users from scrutinizing the internal and external ethics policies."
        },
        {
          "letter": "C",
          "text": "It can help provide qualitative information that can be used to improve the policies."
        },
        {
          "letter": "D",
          "text": "It can help provide transparency around the efforts to improve the policies."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Theo dõi số lượng và mức độ nghiêm trọng của vi phạm đạo đức tạo dữ liệu định lượng minh bạch về nỗ lực cải thiện chính sách (chú ý C nói sai là \"qualitative information\" trong khi đếm số lượng/mức độ là thông tin định lượng) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 252,
      "orig_num": 252,
      "chapter": 1,
      "question": "How does increasing AI performance often conflict with the desire for explainability?",
      "options": [
        {
          "letter": "A",
          "text": "Increasing AI performance sometimes reduces the transparency of input data used in training, making it more difficult to explain decision-making processes."
        },
        {
          "letter": "B",
          "text": "Increasing AI performance sometimes leads to greater model complexity, making it more difficult to explain decision-making processes."
        },
        {
          "letter": "C",
          "text": "Increasing AI performance sometimes leads to certain evaluation metrics no longer being useful, making it more difficult to explain decision-making processes."
        },
        {
          "letter": "D",
          "text": "Increasing AI performance sometimes removes to explain decision-making processes."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Sự đánh đổi kinh điển giữa hiệu năng và khả năng giải thích: mô hình càng chính xác/hiệu năng cao (như mạng sâu) thường càng phức tạp, nên càng khó giải thích — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 253,
      "orig_num": 253,
      "chapter": 1,
      "question": "A model that prioritizes equality on the outputs uses",
      "options": [
        {
          "letter": "A",
          "text": "error rate parity"
        },
        {
          "letter": "B",
          "text": "equality of prediction rate"
        },
        {
          "letter": "C",
          "text": "equality of assignment rate"
        },
        {
          "letter": "D",
          "text": "statistical parity"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ngang bằng thống kê (*statistical parity* / demographic parity) yêu cầu tỷ lệ nhận kết quả đầu ra dương tính là như nhau giữa các nhóm nhân khẩu học — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 254,
      "orig_num": 254,
      "chapter": 1,
      "question": "Once a dataset has been cleaned, which accuracy guideline ensures your model is looking at the problem correctly?",
      "options": [
        {
          "letter": "A",
          "text": "Objective summarization"
        },
        {
          "letter": "B",
          "text": "Domain expertise"
        },
        {
          "letter": "C",
          "text": "Dataset verification"
        },
        {
          "letter": "D",
          "text": "First principles"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Sau khi làm sạch dữ liệu, kiến thức chuyên môn miền (*Domain expertise*) đảm bảo mô hình đang tiếp cận và giải quyết đúng bản chất bài toán — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 255,
      "orig_num": 255,
      "chapter": 1,
      "question": "What is the function of a red team in a penetration testing exercise?",
      "options": [
        {
          "letter": "A",
          "text": "To conduct the simulated attacks."
        },
        {
          "letter": "B",
          "text": "To defend against the simulated attacks."
        },
        {
          "letter": "C",
          "text": "To officiate the simulated attacks."
        },
        {
          "letter": "D",
          "text": "To disable the attacks."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong diễn tập kiểm thử xâm nhập (penetration testing), Đội Đỏ (*Red team*) đóng vai kẻ tấn công thực hiện các cuộc tấn công mô phỏng nhằm phát hiện lỗ hổng — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 256,
      "orig_num": 256,
      "chapter": 1,
      "question": "An ethical impact assessment is ______",
      "options": [
        {
          "letter": "A",
          "text": "Focused on the impact of past ethical risks."
        },
        {
          "letter": "B",
          "text": "Focused on preventing future problems."
        },
        {
          "letter": "C",
          "text": "Focused on identifying the causes of past errors."
        },
        {
          "letter": "D",
          "text": "Focused on identifying the causes of future errors."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Đánh giá tác động đạo đức (*Ethical Impact Assessment*) mang tính chủ động, tập trung dự báo và phòng ngừa các vấn đề đạo đức trong tương lai trước khi triển khai — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 257,
      "orig_num": 257,
      "chapter": 1,
      "question": "In machine learning, what do we plot on the X,Y axis to determine a pareto curve?",
      "options": [
        {
          "letter": "A",
          "text": "Rejection rate, false-positive rate"
        },
        {
          "letter": "B",
          "text": "Rejection rate, subgroup fairness rate"
        },
        {
          "letter": "C",
          "text": "Error rate, true positive rate"
        },
        {
          "letter": "D",
          "text": "Error rate, rejection rate"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Đường cong Pareto trong bài toán đánh đổi công bằng–độ chính xác của khóa học ITE303c biểu diễn tỷ lệ sai số (*Error rate*) và tỷ lệ từ chối/chênh lệch (*rejection rate*) trên hai trục X, Y — [ITE303c Verified Bank](https://www.docsity.com/en/docs/ite303c-exam-questions-and-answers-with-verified-solutions-gojarxriz9/14507050/)."
    },
    {
      "id": 258,
      "orig_num": 258,
      "chapter": 1,
      "question": "If your company need to do the same analysis as new data comes in every month, what is the best term to describe that process?",
      "options": [
        {
          "letter": "A",
          "text": "Pipeline"
        },
        {
          "letter": "B",
          "text": "Workflow"
        },
        {
          "letter": "C",
          "text": "Swimland"
        },
        {
          "letter": "D",
          "text": "Use case"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Quy trình xử lý và phân tích tự động lặp lại mỗi khi có dữ liệu mới chảy vào được gọi là **Pipeline** (data/ML pipeline) — [CertNexus CEET Exam Key](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l-1/20647078/)."
    },
    {
      "id": 259,
      "orig_num": 259,
      "chapter": 1,
      "question": "Why is corporate governance important when thinking about ethical considerations for the development of data-driven technologies?",
      "options": [
        {
          "letter": "A",
          "text": "It provides an accountability framework for stakeholders of the organization to prevent ethical violations."
        },
        {
          "letter": "B",
          "text": "It helps the organization showcase to its customers that it has ethical guidelines."
        },
        {
          "letter": "C",
          "text": "It binds the employees in a moral code that limits the kind of actions they can engage in."
        },
        {
          "letter": "D",
          "text": "It helps the organization have a document to point towards in case an ethical violation occurs."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Quản trị doanh nghiệp (*corporate governance*) thiết lập khung trách nhiệm giải trình cho các bên liên quan nhằm ngăn ngừa vi phạm đạo đức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 260,
      "orig_num": 260,
      "chapter": 1,
      "question": "Which of the following are important to provide to a crisis communication team? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Clear direction on the roles and responsibilities of team members"
        },
        {
          "letter": "B",
          "text": "Permission to tell the public what they want to hear"
        },
        {
          "letter": "C",
          "text": "Access to adequate resources"
        },
        {
          "letter": "D",
          "text": "The ability to work independently of the crisis management team"
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Đội truyền thông khủng hoảng cần được phân định rõ vai trò/trách nhiệm và cấp đủ nguồn lực cần thiết (đồng thời phải phối hợp chặt với đội quản trị khủng hoảng, không hoạt động tách rời) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 261,
      "orig_num": 261,
      "chapter": 1,
      "question": "Fairness in machine learning can protect groups from bias, but can still harm",
      "options": [
        {
          "letter": "A",
          "text": "training datasets"
        },
        {
          "letter": "B",
          "text": "researchers"
        },
        {
          "letter": "C",
          "text": "future models"
        },
        {
          "letter": "D",
          "text": "individuals within those groups"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Công bằng theo nhóm (*group fairness*, như statistical parity) bảo vệ tỷ lệ trung bình của cả nhóm nhưng vẫn có thể gây thiệt hại cho một số cá nhân cụ thể bên trong nhóm đó — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 262,
      "orig_num": 262,
      "chapter": 1,
      "question": "Which of the following should be conducted as part of a risk communication strategy in order to ensure the organization is upholding its regulatory obligations?",
      "options": [
        {
          "letter": "A",
          "text": "Business impact assessment (BIA)"
        },
        {
          "letter": "B",
          "text": "Compliance audit"
        },
        {
          "letter": "C",
          "text": "Ethical risk review"
        },
        {
          "letter": "D",
          "text": "Public relations campaign"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Kiểm toán tuân thủ (*Compliance audit*) xác minh tổ chức đang đáp ứng đầy đủ các nghĩa vụ pháp lý và quy định hiện hành — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 263,
      "orig_num": 263,
      "chapter": 1,
      "question": "When you deliver periodic statements about a crisis to the media, what should the first statement do?",
      "options": [
        {
          "letter": "A",
          "text": "Provide in-depth details about the situation"
        },
        {
          "letter": "B",
          "text": "Survey public opinion of the organization"
        },
        {
          "letter": "C",
          "text": "Set the tone of what is to follow"
        },
        {
          "letter": "D",
          "text": "Accept responsibility for perceived problems"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Tuyên bố đầu tiên gửi báo chí trong khủng hoảng có vai trò định hình giọng điệu/tâm thế (*set the tone*) cho toàn bộ các cập nhật tiếp theo — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 264,
      "orig_num": 264,
      "chapter": 1,
      "question": "Which of the following is an essential asset that helps to operationalize the internal and external ethics policies via procedures?",
      "options": [
        {
          "letter": "A",
          "text": "A designated ethics lead who is solely responsible for the implementation of said procedures"
        },
        {
          "letter": "B",
          "text": "Concrete examples that show how the policies work in practice"
        },
        {
          "letter": "C",
          "text": "A detailed report that presents the various scenarios using technical jargon."
        },
        {
          "letter": "D",
          "text": "A description of the procedures in the annual report of the organization"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Các ví dụ cụ thể (*concrete examples*) minh họa cách áp dụng chính sách vào thực tiễn giúp cụ thể hóa chính sách thành quy trình vận hành — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 265,
      "orig_num": 265,
      "chapter": 1,
      "question": "What causes bias?",
      "options": [
        {
          "letter": "A",
          "text": "Biases are learned from our families, our social groups, and the media."
        },
        {
          "letter": "B",
          "text": "Bias is caused by the media"
        },
        {
          "letter": "C",
          "text": "Bias is biological, we are born with it"
        },
        {
          "letter": "D",
          "text": "Biases are caused by the opinions of our families"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thiên kiến không phải bẩm sinh hoàn toàn mà hình thành và được học hỏi từ gia đình, nhóm xã hội và truyền thông — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 266,
      "orig_num": 266,
      "chapter": 1,
      "question": "Delete unused data ______ is a method of data minimization",
      "options": [
        {
          "letter": "A",
          "text": "early and often"
        },
        {
          "letter": "B",
          "text": "before threat modeling"
        },
        {
          "letter": "C",
          "text": "after fairness preparations"
        },
        {
          "letter": "D",
          "text": "before modeling"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Nguyên tắc thực hành tối thiểu hóa dữ liệu là xóa bỏ dữ liệu không còn sử dụng càng sớm và thường xuyên càng tốt (*early and often*) — [GDPR Article 5](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/) và [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 267,
      "orig_num": 267,
      "chapter": 1,
      "question": "Why is it impractical to protect all possible subgroups in predictive models?",
      "options": [
        {
          "letter": "A",
          "text": "Accuracy will be lowered beyond a reasonable rate"
        },
        {
          "letter": "B",
          "text": "Fairness scores won't be high enough to be reasonable"
        },
        {
          "letter": "C",
          "text": "Individuals do not need protection from predictive models"
        },
        {
          "letter": "D",
          "text": "There won't be enough data to reflect each subgroup"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Khi cố gắng áp đặt ràng buộc công bằng cho mọi tổ hợp nhóm con giao thoa có thể (gerrymandering fairness), độ chính xác của mô hình sẽ tụt giảm xuống dưới mức chấp nhận được — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 268,
      "orig_num": 268,
      "chapter": 1,
      "question": "What is the primary purpose of obtaining feedback about an ethical crisis?",
      "options": [
        {
          "letter": "A",
          "text": "To demonstrate compliance"
        },
        {
          "letter": "B",
          "text": "To make operational improvements"
        },
        {
          "letter": "C",
          "text": "To appeases concerned stakeholders"
        },
        {
          "letter": "D",
          "text": "To motivate internal personnel"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Mục đích chính của việc thu thập phản hồi sau khủng hoảng đạo đức là rút kinh nghiệm để cải tiến vận hành (*operational improvements*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 269,
      "orig_num": 269,
      "chapter": 1,
      "question": "Which of the following are best practices for incorporating inclusive design in AI projects? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Solve for many, extend to one."
        },
        {
          "letter": "B",
          "text": "Keep machines and humans separate."
        },
        {
          "letter": "C",
          "text": "Consider bias a spectrum."
        },
        {
          "letter": "D",
          "text": "Leverage customer input to reduce bias."
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "Thiết kế bao trùm (*inclusive design*) xem thiên lệch như một phổ liên tục (*a spectrum*, không phải nhị phân có/không) và tận dụng phản hồi khách hàng để giảm thiên lệch (nguyên tắc thiết kế bao trùm của Microsoft là *\"Solve for one, extend to many\"*, ngược lại với A) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 270,
      "orig_num": 270,
      "chapter": 1,
      "question": "Why do smart toys raise additional ethical concerns over those that are raised in the course of other products and services that use AI?",
      "options": [
        {
          "letter": "A",
          "text": "They are used in the privacy of homes rather than in public settings, like other products or services."
        },
        {
          "letter": "B",
          "text": "The smart toys store personal data on the device, which can be stolen."
        },
        {
          "letter": "C",
          "text": "It is difficult to obtain informed consent for the use of the smart toy."
        },
        {
          "letter": "D",
          "text": "Children are more susceptible to manipulation and therefore need extra protective measures."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trẻ em dễ bị tác động và thao túng tâm lý hơn người lớn, do đó đồ chơi thông minh tích hợp AI đòi hỏi các biện pháp bảo vệ bổ sung nghiêm ngặt — [COPPA — FTC](https://www.ftc.gov/business-guidance/resources/childrens-online-privacy-protection-rule-not-just-kids-sites) và [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 271,
      "orig_num": 271,
      "chapter": 1,
      "question": "The Data minimization principle requires that you limit data collection to only what is ______",
      "options": [
        {
          "letter": "A",
          "text": "necessary for differential privacy"
        },
        {
          "letter": "B",
          "text": "optional for a chain of command"
        },
        {
          "letter": "C",
          "text": "needed to have k-anonymity"
        },
        {
          "letter": "D",
          "text": "required to fulfill a specific purpose"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Nguyên tắc tối thiểu hóa dữ liệu yêu cầu chỉ thu thập đúng lượng dữ liệu cần thiết để hoàn thành mục đích cụ thể đã xác định — [ICO — Data Minimisation (GDPR Art. 5)](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/)."
    },
    {
      "id": 272,
      "orig_num": 272,
      "chapter": 1,
      "question": "Which of the following best describes a marketing persona?",
      "options": [
        {
          "letter": "A",
          "text": "A character that encapsulates a brand's personality"
        },
        {
          "letter": "B",
          "text": "A description of a type of character based upon demographics, habits, and interests"
        },
        {
          "letter": "C",
          "text": "An individual who assists with the activity of marketing"
        },
        {
          "letter": "D",
          "text": "The emotional impression that a customer has about a product or category of goods"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Chân dung khách hàng (*marketing persona*) là hồ sơ mô tả nhóm đối tượng dựa trên nhân khẩu học, thói quen và sở thích — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 273,
      "orig_num": 273,
      "chapter": 1,
      "question": "Which of the following situations would most likely require communication to external stakeholders? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "The organization's AI product has a defect and needs to be recalled."
        },
        {
          "letter": "B",
          "text": "The organization's data-driven service will receive an update that enhances its accuracy."
        },
        {
          "letter": "C",
          "text": "The organization's change management strategy has been modified."
        },
        {
          "letter": "D",
          "text": "The organization plans to adopt a new ethical framework to support the implementation of an AI system."
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Thu hồi sản phẩm lỗi (A) và cập nhật dịch vụ ảnh hưởng trực tiếp đến người dùng/khách hàng (B) cần truyền thông tới bên liên quan bên ngoài; còn thay đổi quản trị nội bộ (C, D) chủ yếu là truyền thông nội bộ — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 274,
      "orig_num": 274,
      "chapter": 1,
      "question": "Which of the following helps to ensure that internal and external ethics policies are adhered to in practice?",
      "options": [
        {
          "letter": "A",
          "text": "Having unambiguous procedures tied to the clauses of the policy"
        },
        {
          "letter": "B",
          "text": "Ensuring the policies have ample room for flexibility in implementation"
        },
        {
          "letter": "C",
          "text": "Developing procedures first and then creating policies that reflect those procedures."
        },
        {
          "letter": "D",
          "text": "Including detailed legalese in the policy that mirrors regulatory requirements."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Để chính sách đạo đức được tuân thủ thực sự, cần gắn các điều khoản chính sách với các quy trình thực thi rõ ràng, không mơ hồ (*unambiguous procedures*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 275,
      "orig_num": 275,
      "chapter": 1,
      "question": "The explainable AI movement states that cooperation between agents, in this case, algorithms and humans, depends on which of the following?",
      "options": [
        {
          "letter": "A",
          "text": "trust"
        },
        {
          "letter": "B",
          "text": "human rights"
        },
        {
          "letter": "C",
          "text": "competition"
        },
        {
          "letter": "D",
          "text": "privacy"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Phong trào Explainable AI (XAI) khẳng định sự hợp tác hiệu quả giữa con người và thuật toán phụ thuộc cốt lõi vào lòng tin (*trust*) — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 276,
      "orig_num": 276,
      "chapter": 1,
      "question": "Which type of edge case is caused by data outside the normal distribution?",
      "options": [
        {
          "letter": "A",
          "text": "Overfitting"
        },
        {
          "letter": "B",
          "text": "Outliers"
        },
        {
          "letter": "C",
          "text": "Errors"
        },
        {
          "letter": "D",
          "text": "Noise"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Các điểm dữ liệu nằm xa ngoài phân phối bình thường là các giá trị ngoại lai (*Outliers*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 277,
      "orig_num": 277,
      "chapter": 1,
      "question": "Which of the following is a best practice for incorporating diversity, equity, and inclusiveness in communication?",
      "options": [
        {
          "letter": "A",
          "text": "Promote an organizational culture that embraces these values"
        },
        {
          "letter": "B",
          "text": "Ensure multiple groups of people based on race, gender, etc., are communicating in different ways"
        },
        {
          "letter": "C",
          "text": "Focus on the organization's intended message rather than incorporating feedback from external stakeholders"
        },
        {
          "letter": "D",
          "text": "Reassure customers that the organization is diverse, equitable, and inclusive"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Tích hợp DEI thực chất vào truyền thông bắt đầu từ việc xây dựng văn hóa tổ chức thực sự đề cao các giá trị đa dạng, công bằng và hòa nhập — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/risk-management/quiz-coursera-quiz-coursera-quiz-coursera/15239745)."
    },
    {
      "id": 278,
      "orig_num": 278,
      "chapter": 1,
      "question": "Are criminal justice risk assessments race-neutral?",
      "options": [
        {
          "letter": "A",
          "text": "No, it is designed with intention to be unfair."
        },
        {
          "letter": "B",
          "text": "Yes, technology in itself is not racist."
        },
        {
          "letter": "C",
          "text": "No, the data is biased as it reflects historical bias."
        },
        {
          "letter": "D",
          "text": "Yes, algorithms replace human judgement and they are unbiased."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Các công cụ đánh giá rủi ro tái phạm trong tư pháp hình sự (như COMPAS) không trung lập về chủng tộc vì dữ liệu lịch sử dùng để huấn luyện chứa đựng thiên kiến lịch sử — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 279,
      "orig_num": 279,
      "chapter": 1,
      "question": "How is culture building workshop different from ethics training?",
      "options": [
        {
          "letter": "A",
          "text": "Culture-building workshops teaches people how to integrate company values into daily practice, while ethics training teaches the company values."
        },
        {
          "letter": "B",
          "text": "Culture-building workshops teach the company values, while ethics training teaches people how to integrate company values into daily practice."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đào tạo đạo đức (*ethics training*) giảng dạy các giá trị/chuẩn mực của công ty, còn hội thảo xây dựng văn hóa (*culture-building workshops*) hướng dẫn nhân viên tích hợp các giá trị đó vào thực hành hàng ngày — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 280,
      "orig_num": 280,
      "chapter": 1,
      "question": "Which of the following is an example of applied ethics?",
      "options": [
        {
          "letter": "A",
          "text": "Pluralism"
        },
        {
          "letter": "B",
          "text": "Professional ethics"
        },
        {
          "letter": "C",
          "text": "Moral relativism"
        },
        {
          "letter": "D",
          "text": "Virtue ethics"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Đạo đức nghề nghiệp (*Professional ethics*) là một phân nhánh của đạo đức ứng dụng (*applied ethics*), còn Virtue ethics là đạo đức chuẩn tắc, Moral relativism và Pluralism thuộc siêu đạo đức/lý thuyết đạo đức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 281,
      "orig_num": 281,
      "chapter": 1,
      "question": "Which of the following describes the black box problem in AI?",
      "options": [
        {
          "letter": "A",
          "text": "It is difficult to understand the nature of data being used to train an AI model."
        },
        {
          "letter": "B",
          "text": "It is difficult to understand how or why an AI system made a particular decision."
        },
        {
          "letter": "C",
          "text": "It is difficult to understand the results that come from an AI system."
        },
        {
          "letter": "D",
          "text": "It is difficult to understand the reports that generate by an AI system."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Vấn đề hộp đen trong AI là sự khó khăn khi lý giải *bằng cách nào* hoặc *tại sao* hệ thống AI lại đưa ra một quyết định cụ thể — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 282,
      "orig_num": 282,
      "chapter": 1,
      "question": "An unintended negative outcome of programming a broad goal into general intelligence is known as",
      "options": [
        {
          "letter": "A",
          "text": "an enduring output"
        },
        {
          "letter": "B",
          "text": "artificial sanctification"
        },
        {
          "letter": "C",
          "text": "perverse instantiation"
        },
        {
          "letter": "D",
          "text": "an ethical dilemma"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khái niệm *Perverse instantiation* (Nick Bostrom, *Superintelligence*) chỉ kết quả tiêu cực ngoài ý muốn khi AGI thực thi một mục tiêu được lập trình quá rộng theo cách cực đoan gây hại cho con người — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 283,
      "orig_num": 283,
      "chapter": 1,
      "question": "What is a culture of appreciation?",
      "options": [
        {
          "letter": "A",
          "text": "An incentive structure that encourages all top directors to identify people who deserve a reward for behaving ethically."
        },
        {
          "letter": "B",
          "text": "An incentive structure that encourages managers to identify people who deserve a reward for behaving ethically."
        },
        {
          "letter": "C",
          "text": "An incentive structure that encourages external stakeholders to identify people who deserve a reward for behaving ethically."
        },
        {
          "letter": "D",
          "text": "An incentive structure that encourages all employees to identify people who deserve a reward for behaving ethically."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Văn hóa ghi nhận (*culture of appreciation*) tạo cơ chế khuyến khích **tất cả nhân viên** chủ động ghi nhận và đề xuất khen thưởng đồng nghiệp có hành vi đạo đức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 284,
      "orig_num": 284,
      "chapter": 1,
      "question": "Which of the following describe corporate hegemony? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Making multiple investments in a similar space to improve the outcomes of success"
        },
        {
          "letter": "B",
          "text": "Consolidating interests through mergers and acquisitions"
        },
        {
          "letter": "C",
          "text": "Locking out smaller players, leading to monopolies or cartels"
        },
        {
          "letter": "D",
          "text": "Spending large sums on corporate branding and marketing"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Quyền bá chủ doanh nghiệp (*corporate hegemony*) biểu hiện qua việc thâu tóm/sáp nhập (M&A) để tập trung quyền lực và loại bỏ đối thủ nhỏ, dẫn tới độc quyền hoặc liên minh độc quyền — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 285,
      "orig_num": 285,
      "chapter": 1,
      "question": "One benefit of an explainable model is",
      "options": [
        {
          "letter": "A",
          "text": "privacy is preserved"
        },
        {
          "letter": "B",
          "text": "recruiting leverage"
        },
        {
          "letter": "C",
          "text": "less competition"
        },
        {
          "letter": "D",
          "text": "the model is more accurate"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong giáo trình ITE303c, bên cạnh niềm tin người dùng, một lợi ích kinh doanh được nêu rõ của việc xây dựng mô hình minh bạch/đạo đức là lợi thế tuyển dụng nhân tài (*recruiting leverage*) — trong khi độ chính xác thường giảm nhẹ và cạnh tranh có thể tăng chứ không giảm — [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 286,
      "orig_num": 286,
      "chapter": 1,
      "question": "Which type of entity are the OECD Principles on Artificial Intelligence mostly geared towards?",
      "options": [
        {
          "letter": "A",
          "text": "Individuals"
        },
        {
          "letter": "B",
          "text": "Municipal governments"
        },
        {
          "letter": "C",
          "text": "National governments"
        },
        {
          "letter": "D",
          "text": "Private corporations"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Nguyên tắc AI của OECD là tiêu chuẩn liên chính phủ đầu tiên, chủ yếu hướng tới các chính phủ quốc gia (*National governments*) để xây dựng chính sách và luật pháp — [OECD AI Principles](https://academy.evalcommunity.com/oecd-ai-principles/)."
    },
    {
      "id": 287,
      "orig_num": 287,
      "chapter": 1,
      "question": "Which of the following are objectives of a forensic analysis? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "To inform stakeholders that an incident has occurred."
        },
        {
          "letter": "B",
          "text": "To determine what occurred in an incident."
        },
        {
          "letter": "C",
          "text": "To identify who or what is responsible for an incident."
        },
        {
          "letter": "D",
          "text": "To mitigate the effects of an incident."
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Phân tích điều tra số (*forensic analysis*) nhằm xác định chính xác chuyện gì đã xảy ra trong sự cố và xác định ai/tác nhân nào chịu trách nhiệm — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 288,
      "orig_num": 288,
      "chapter": 1,
      "question": "In presenting an audit report, a researcher would",
      "options": [
        {
          "letter": "A",
          "text": "prevent the model from launching"
        },
        {
          "letter": "B",
          "text": "score the weight of input attributes on output"
        },
        {
          "letter": "C",
          "text": "de-bias the results"
        },
        {
          "letter": "D",
          "text": "re-train the model"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi trình bày báo cáo kiểm toán mô hình (audit report), nhà nghiên cứu chấm điểm trọng số/mức độ ảnh hưởng của từng thuộc tính đầu vào lên kết quả đầu ra — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 289,
      "orig_num": 289,
      "chapter": 1,
      "question": "The tendency to only seek attributes in existing collected data is known as",
      "options": [
        {
          "letter": "A",
          "text": "observer bias"
        },
        {
          "letter": "B",
          "text": "availability bias"
        },
        {
          "letter": "C",
          "text": "prejudice bias"
        },
        {
          "letter": "D",
          "text": "exclusion bias"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Thiên lệch sẵn có (*availability bias*) trong khoa học dữ liệu là xu hướng chỉ tìm kiếm và sử dụng các thuộc tính có sẵn trong dữ liệu đã thu thập mà bỏ qua biến quan trọng khác — [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 290,
      "orig_num": 290,
      "chapter": 1,
      "question": "The Netflix prize privacy scandal is an example of reidentification through",
      "options": [
        {
          "letter": "A",
          "text": "k-anonymity"
        },
        {
          "letter": "B",
          "text": "database leaks"
        },
        {
          "letter": "C",
          "text": "multiple datasets"
        },
        {
          "letter": "D",
          "text": "sensitive columns"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Vụ bê bối quyền riêng tư Netflix Prize (Narayanan & Shmatikov, 2008) chứng minh dữ liệu đánh giá phim đã ẩn danh của Netflix vẫn bị tái định danh khi ghép chéo với tập dữ liệu công khai của IMDb (*multiple datasets*) — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 291,
      "orig_num": 291,
      "chapter": 1,
      "question": "In a classification model that determines whether or not a customer qualifies for a coupon, a significantly lower percentage of males qualified than females. Which of the following types of discrimination does this outcome potentially represent?",
      "options": [
        {
          "letter": "A",
          "text": "Disparate treatment"
        },
        {
          "letter": "B",
          "text": "Disparate impact"
        },
        {
          "letter": "C",
          "text": "Disparate non-impact"
        },
        {
          "letter": "D",
          "text": "Disparate mistreatment"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Tác động bất cân xứng (*Disparate impact*) là phân biệt đối xử gián tiếp xảy ra khi một quy tắc/mô hình bề ngoài trung lập nhưng tạo ra tỷ lệ kết quả khác biệt đáng kể giữa các nhóm được bảo vệ — [IBM AI Fairness 360](https://ai-fairness-360.org/)."
    },
    {
      "id": 292,
      "orig_num": 292,
      "chapter": 1,
      "question": "Which of the following are cost functions used to evaluate linear regression models? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Accuracy"
        },
        {
          "letter": "B",
          "text": "Mean squared error (MSE)"
        },
        {
          "letter": "C",
          "text": "Root mean squared error (RMSE)"
        },
        {
          "letter": "D",
          "text": "Recall"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "MSE và RMSE là hai hàm mất mát/chỉ số đánh giá chuẩn cho mô hình hồi quy tuyến tính (Accuracy và Recall dùng cho bài toán phân loại) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 293,
      "orig_num": 293,
      "chapter": 1,
      "question": "Which of the following describes the goal of integrity when it comes to cybersecurity?",
      "options": [
        {
          "letter": "A",
          "text": "Ensuring that data hasn't been modified without authorization."
        },
        {
          "letter": "B",
          "text": "Ensuring that data is not changed."
        },
        {
          "letter": "C",
          "text": "Ensuring that data is accessible to those who need it."
        },
        {
          "letter": "D",
          "text": "Ensuring that data is kept private."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong bộ ba CIA (*Confidentiality, Integrity, Availability*), Tính toàn vẹn (*Integrity*) đảm bảo dữ liệu không bị sửa đổi trái phép — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 294,
      "orig_num": 294,
      "chapter": 1,
      "question": "Which of the following Python tools is designed to integrate with Google's Cloud AI platform?",
      "options": [
        {
          "letter": "A",
          "text": "What-If"
        },
        {
          "letter": "B",
          "text": "SHAP"
        },
        {
          "letter": "C",
          "text": "ELI5"
        },
        {
          "letter": "D",
          "text": "LIME"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "*What-If Tool (WIT)* do Google PAIR phát triển được thiết kế tích hợp trực tiếp với TensorBoard và Google Cloud AI Platform để kiểm thử trực quan công bằng và giải thích mô hình — [Google Cloud Blog — What-If Tool](https://cloud.google.com/blog/products/ai-machine-learning/introducing-the-what-if-tool-for-cloud-ai-platform-models)."
    },
    {
      "id": 295,
      "orig_num": 295,
      "chapter": 1,
      "question": "Which of the following negative consequences is the direct result of failing to be truthful in communicating about a crisis?",
      "options": [
        {
          "letter": "A",
          "text": "Discrimination"
        },
        {
          "letter": "B",
          "text": "Security risk"
        },
        {
          "letter": "C",
          "text": "Reputational damage"
        },
        {
          "letter": "D",
          "text": "Financial loss"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thiếu trung thực trong truyền thông khủng hoảng gây ra hậu quả trực tiếp nhất là tổn hại danh tiếng (*reputational damage*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 296,
      "orig_num": 296,
      "chapter": 1,
      "question": "A good example of cultural reflection in training data is",
      "options": [
        {
          "letter": "A",
          "text": "an image recognition model selects one face over another based on sample data"
        },
        {
          "letter": "B",
          "text": "a model selects for one demographic less often because of their historical representation"
        },
        {
          "letter": "C",
          "text": "a model fails to recognize cultural differences due to incorrect attributes"
        },
        {
          "letter": "D",
          "text": "a predictive model incorporates training data from a variety of sources"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Phản chiếu văn hóa (*cultural reflection*) trong dữ liệu huấn luyện xảy ra khi mô hình ít chọn một nhóm nhân khẩu học hơn vì nhóm đó vốn ít xuất hiện trong dữ liệu lịch sử của xã hội — [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 297,
      "orig_num": 297,
      "chapter": 1,
      "question": "Which of the following describes dual-use or multipurpose data?",
      "options": [
        {
          "letter": "A",
          "text": "Data that can be used in multiple devices or formats, such as a video on a Smart TV, tablet, and computer."
        },
        {
          "letter": "B",
          "text": "Data collected for one application that could also be applied to another application in a different domain."
        },
        {
          "letter": "C",
          "text": "Data that can be transformed into multiple forms, e.g. extracting audio from a video file."
        },
        {
          "letter": "D",
          "text": "Data that can be easily shared with a partner or family member for mutual enjoyment."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Dữ liệu lưỡng dụng/đa mục đích (*dual-use / multipurpose data*) là dữ liệu thu thập cho một ứng dụng nhưng có thể bị tái sử dụng cho ứng dụng khác ở lĩnh vực hoàn toàn khác — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 298,
      "orig_num": 298,
      "chapter": 1,
      "question": "Which of these steps follows the most logical order for a low-to-high sorting algorithm?",
      "options": [
        {
          "letter": "A",
          "text": "Scan to find the smallest number\nSet to 0 in the index in the output array\nRemove that number from the input array\nRepeat steps 1-3, but add 1 to the index number for each loop"
        },
        {
          "letter": "B",
          "text": "Scan to find the smallest number\nSet to 0 in the index in the output array\nRemove that number from the input array"
        },
        {
          "letter": "C",
          "text": "Scan to find the smallest number\nSet the length of the array in the index in the output array\nRemove that number from the input\nRepeat steps 1-3, but add 1 to the index number for each loop"
        },
        {
          "letter": "D",
          "text": "Scan to find the largest number\nSet to 0 in the index in the output array"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đây là logic chuẩn của thuật toán sắp xếp chọn (*selection sort*) tăng dần: tìm số nhỏ nhất, đặt vào chỉ số 0 của mảng đầu ra, xóa khỏi mảng đầu vào, rồi lặp lại và tăng chỉ số thêm 1 sau mỗi vòng — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 299,
      "orig_num": 299,
      "chapter": 1,
      "question": "How are predictive models used in hedge funds?",
      "options": [
        {
          "letter": "A",
          "text": "they predict whether people will be able to pay off loans, and then provide loans"
        },
        {
          "letter": "B",
          "text": "they predict future movement of stocks and find points to exploit the market moving in either direction"
        },
        {
          "letter": "C",
          "text": "they aid researchers by forecasting financial collapse"
        },
        {
          "letter": "D",
          "text": "they provide predictions to shareholders to estimate returns"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Các quỹ đầu cơ (*hedge funds*) dùng mô hình dự đoán để dự báo biến động giá cổ phiếu và tìm điểm khai thác lợi nhuận dù thị trường tăng hay giảm — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 300,
      "orig_num": 300,
      "chapter": 1,
      "question": "What is the purpose of differential privacy?",
      "options": [
        {
          "letter": "A",
          "text": "To enable parties to share private data without revealing individuals represented in the data."
        },
        {
          "letter": "B",
          "text": "To remove the direct identifiers that can be used to identify individuals."
        },
        {
          "letter": "C",
          "text": "To only allow certain parties to access certain portions of the data."
        },
        {
          "letter": "D",
          "text": "To ensure the data is completely confidential and cannot be read by unauthorized parties."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Quyền riêng tư vi sai cho phép chia sẻ và phân tích dữ liệu tổng hợp mà không làm lộ danh tính hay đóng góp của từng cá nhân trong tập dữ liệu — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 301,
      "orig_num": 301,
      "chapter": 1,
      "question": "Which of the following are important ethical elements to safeguard within ethical AI systems? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Accountability and management of bias."
        },
        {
          "letter": "B",
          "text": "The number of layers, tensors, or parameters used in a model."
        },
        {
          "letter": "C",
          "text": "Performance and optimization."
        },
        {
          "letter": "D",
          "text": "Transparency and explainability, balanced with privacy."
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Hai trụ cột đạo đức cốt lõi cần bảo vệ trong hệ thống AI là trách nhiệm giải trình/quản lý thiên lệch và minh bạch/giải thích cân bằng với quyền riêng tư — [Berkman Klein Center — Principled AI](https://cyber.harvard.edu/publication/2020/principled-ai)."
    },
    {
      "id": 302,
      "orig_num": 302,
      "chapter": 1,
      "question": "What is one possible reason a model may predict a higher crime rate based on datasets used?",
      "options": [
        {
          "letter": "A",
          "text": "If drug arrests are historically high in that area, the model may correlate crime with areas of high drug use based on the datasets"
        },
        {
          "letter": "B",
          "text": "The model's training curve was not provided enough data"
        },
        {
          "letter": "C",
          "text": "If a dataset isn't properly formatted, crime may be linked to the error function, outputting false data"
        },
        {
          "letter": "D",
          "text": "If crime is down in an area, a model may predict a parabolic curve which estimates crime is due to rise again"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Dữ liệu bắt giữ lịch sử (ví dụ bắt giữ ma túy cao ở một khu vực do tuần tra nhiều) khiến mô hình học tương quan sai lệch và dự đoán tỷ lệ tội phạm cao tại khu vực đó — [ITE303c Verified Bank](https://www.docsity.com/en/docs/ki-3-ai-ite303c-exam-questions-and-answers-with-verified-solutions-2025/14507077/)."
    },
    {
      "id": 303,
      "orig_num": 303,
      "chapter": 1,
      "question": "When your collected data doesn't accurately reflect the full environment, you're experiencing",
      "options": [
        {
          "letter": "A",
          "text": "prejudice bias"
        },
        {
          "letter": "B",
          "text": "observer bias"
        },
        {
          "letter": "C",
          "text": "exclusion bias"
        },
        {
          "letter": "D",
          "text": "sample bias"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Thiên lệch mẫu (*sample bias*) xảy ra khi tập dữ liệu thu thập không phản ánh đầy đủ và chính xác môi trường thực tế — [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 304,
      "orig_num": 304,
      "chapter": 1,
      "question": "Which of the following are ways that regulations differ from ethical frameworks? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Regulations are often industry led."
        },
        {
          "letter": "B",
          "text": "Regulations are flexible in their implementation."
        },
        {
          "letter": "C",
          "text": "Regulations have legal enforcement behind them."
        },
        {
          "letter": "D",
          "text": "Regulations provide a clear basis for potential litigation."
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "Khác với khung đạo đức (tự nguyện, linh hoạt), quy định pháp luật (*regulations*) có tính cưỡng chế pháp lý (*legal enforcement*) và là căn cứ rõ ràng cho việc kiện tụng (*litigation*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 305,
      "orig_num": 305,
      "chapter": 1,
      "question": "Which of the following is the most important ethical consideration regarding technical developments like deepfakes?",
      "options": [
        {
          "letter": "A",
          "text": "They take away monetization opportunities, leaving individuals unfairly compensated for their data."
        },
        {
          "letter": "B",
          "text": "They usurp a person's likeness and can then be weaponized against them."
        },
        {
          "letter": "C",
          "text": "They violate data sharing agreements in many jurisdictions."
        },
        {
          "letter": "D",
          "text": "They are built on technological progress made by a third-party organization."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Rủi ro đạo đức nghiêm trọng nhất của deepfake là chiếm đoạt hình ảnh/giọng nói của cá nhân để bôi nhọ, lừa đảo hoặc vũ khí hóa chống lại họ — [Montreal Declaration for Responsible AI](https://montrealdeclaration-responsibleai.com/the-declaration/)."
    },
    {
      "id": 306,
      "orig_num": 306,
      "chapter": 1,
      "question": "Which school of philosophical thought primarily advocates for a global moral code?",
      "options": [
        {
          "letter": "A",
          "text": "Utilitarianism"
        },
        {
          "letter": "B",
          "text": "Deontology"
        },
        {
          "letter": "C",
          "text": "Virtue ethics"
        },
        {
          "letter": "D",
          "text": "Virtual ethics"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Nghĩa vụ luận (*Deontology*, tiêu biểu là Mệnh lệnh tuyệt đối của Kant) chủ trương các quy tắc đạo đức phổ quát áp dụng chung cho mọi người (*global moral code*) — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/certified-ethical-emerging-technologist/ite302-c-aaa/81047276)."
    },
    {
      "id": 307,
      "orig_num": 307,
      "chapter": 1,
      "question": "Which type of fairness fails to address merit while maintaining accuracy?",
      "options": [
        {
          "letter": "A",
          "text": "error rate parity"
        },
        {
          "letter": "B",
          "text": "statistical parity"
        },
        {
          "letter": "C",
          "text": "equality of false positives"
        },
        {
          "letter": "D",
          "text": "equality of prediction rate"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Ngang bằng thống kê (*statistical parity*) chỉ ép tỷ lệ đầu ra bằng nhau giữa các nhóm mà bỏ qua yếu tố năng lực/xứng đáng (*merit*) của từng cá nhân — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 308,
      "orig_num": 308,
      "chapter": 1,
      "question": "Which of the following describes the purpose of having an Ethics Board for a data-driven organization?",
      "options": [
        {
          "letter": "A",
          "text": "An Ethics Board can help maintain an organization's values-based intentions and increase transparency into how they use data-driven technologies."
        },
        {
          "letter": "B",
          "text": "An Ethics Board can help maintain an organization's values-based intentions and decrease the inherent dangers of autonomous technologies."
        },
        {
          "letter": "C",
          "text": "An Ethics Board can help maintain an organization's profit margins and increase transparency into how they increase their profits."
        },
        {
          "letter": "D",
          "text": "An Ethics Board can increase transparency into how the organization uses AI or autonomous technologies."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Hội đồng đạo đức giúp duy trì định hướng dựa trên giá trị của tổ chức và gia tăng tính minh bạch về cách sử dụng công nghệ dữ liệu — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 309,
      "orig_num": 309,
      "chapter": 1,
      "question": "Which of the following is an important action needed for the finalization of internal and external ethics policies before approval?",
      "options": [
        {
          "letter": "A",
          "text": "Discarding open issues to provide a clean slate for the next iteration of the policies"
        },
        {
          "letter": "B",
          "text": "Documenting the assumptions and choices made in the drafting of the policies"
        },
        {
          "letter": "C",
          "text": "Testing the policy in an already deployed project setting"
        },
        {
          "letter": "D",
          "text": "Ensuring the policies are the same as those from other peer organizations"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trước khi phê duyệt chính sách đạo đức, cần ghi chép đầy đủ các giả định và lựa chọn trong quá trình soạn thảo để đảm bảo khả năng truy xuất và giải trình về sau — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 310,
      "orig_num": 310,
      "chapter": 1,
      "question": "Why are environmental concerns important to consider in the ethical development of data-driven technologies?",
      "options": [
        {
          "letter": "A",
          "text": "Data-driven technologies can cause secondary, indirect, or cumulative effects on the environment that might impact people in the long term."
        },
        {
          "letter": "B",
          "text": "Data-driven technologies directly impact the environment through the invasive mining of resources to create the technologies."
        },
        {
          "letter": "C",
          "text": "Data-driven technologies directly impact the environment through pollution."
        },
        {
          "letter": "D",
          "text": "Data-driven technologies directly impact living things via displacement."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Công nghệ dữ liệu và AI (tiêu thụ điện năng trung tâm dữ liệu, rác thải điện tử) gây ra các tác động gián tiếp, thứ cấp và tích lũy lâu dài lên môi trường và con người — [Montreal Declaration for Responsible AI](https://montrealdeclaration-responsibleai.com/the-declaration/) và [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 311,
      "orig_num": 311,
      "chapter": 1,
      "question": "Which of the following risk analysis methods use words like \"likely,\" \"unlikely,\" and \"rare\" to describe the likelihood of risk, and words like \"low,\" \"medium,\" and \"high\" to describe the impact of risk? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Semi-qualitative analysis"
        },
        {
          "letter": "B",
          "text": "Quantitative analysis"
        },
        {
          "letter": "C",
          "text": "Semi-quantitative analysis"
        },
        {
          "letter": "D",
          "text": "Qualitative analysis"
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "Phân tích định tính (*Qualitative analysis*) sử dụng thang từ ngữ mô tả mức độ (*likely, unlikely, low, medium, high*), còn phân tích bán định lượng (*Semi-quantitative analysis*) kết hợp thang từ ngữ này với điểm số tương ứng — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 312,
      "orig_num": 312,
      "chapter": 1,
      "question": "In reverse-engineering a double coin flip differential model, what would be the amount of truthful “yes/no” responses in our dataset?",
      "options": [
        {
          "letter": "A",
          "text": "75%"
        },
        {
          "letter": "B",
          "text": "25%"
        },
        {
          "letter": "C",
          "text": "100%"
        },
        {
          "letter": "D",
          "text": "50%"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong cơ chế tung 2 đồng xu (*randomized response*): lần tung 1 có 50% trả lời thật; 50% còn lại tung đồng xu 2 để trả lời ngẫu nhiên (trong đó một nửa = 25% tình cờ trùng với sự thật). Tổng tỷ lệ câu trả lời đúng sự thật là 50% + 25% = 75% — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 313,
      "orig_num": 313,
      "chapter": 1,
      "question": "Which team typically oversees penetration test operations and adherence to the rules of engagement (ROE)?",
      "options": [
        {
          "letter": "A",
          "text": "Blue team"
        },
        {
          "letter": "B",
          "text": "Red team"
        },
        {
          "letter": "C",
          "text": "Purple team"
        },
        {
          "letter": "D",
          "text": "White team"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong diễn tập an ninh mạng, Đội Trắng (*White team*) đóng vai trọng tài giám sát toàn bộ hoạt động kiểm thử xâm nhập và việc tuân thủ Quy tắc giao chiến (*Rules of Engagement — ROE*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 314,
      "orig_num": 314,
      "chapter": 1,
      "question": "Which of the following is a platform that includes hundreds of security exploit tools?",
      "options": [
        {
          "letter": "A",
          "text": "Zenmap"
        },
        {
          "letter": "B",
          "text": "Nmap"
        },
        {
          "letter": "C",
          "text": "Kali Linux"
        },
        {
          "letter": "D",
          "text": "Wireshark"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Kali Linux** là bản phân phối Linux chuyên dụng cho kiểm thử xâm nhập, tích hợp sẵn hàng trăm công cụ kiểm tra và khai thác bảo mật (Nmap/Zenmap chỉ là công cụ quét mạng; Wireshark là công cụ phân tích gói tin) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 315,
      "orig_num": 315,
      "chapter": 1,
      "question": "You want to solicit feedback from users who are seeking explanations about your AI products and services. So, you decide to place a form on your marketing website that users can fill out. Which of the following is the best way to structure that form for the purpose of collecting useful feedback?",
      "options": [
        {
          "letter": "A",
          "text": "Provide a drop-down menu of feedback categories that users can select from, with a promise that you'll follow up via email."
        },
        {
          "letter": "B",
          "text": "Provide a series of open questions with a single-line entry field where users can provide short answers."
        },
        {
          "letter": "C",
          "text": "Provide a series of yes or no questions with radio buttons where users select their respective answers."
        },
        {
          "letter": "D",
          "text": "Provide a large, unrestricted text box where users can enter their thoughts at length."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Biểu mẫu có danh mục thả xuống (*drop-down menu*) giúp phân loại chính xác nhu cầu giải thích của người dùng và cam kết phản hồi qua email đảm bảo theo sát từng trường hợp — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 316,
      "orig_num": 316,
      "chapter": 1,
      "question": "Which of the following are important steps to document during an auditing process? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Provide significant advance notice before an audit."
        },
        {
          "letter": "B",
          "text": "Specify and document what precisely is being audited."
        },
        {
          "letter": "C",
          "text": "Specify a purpose for the audit or an agenda to be covered."
        },
        {
          "letter": "D",
          "text": "Document the audit procedures to be followed."
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Tài liệu hóa kiểm toán bắt buộc phải xác định rõ phạm vi/đối tượng kiểm toán (*what precisely is being audited*) và quy trình kiểm toán (*audit procedures*) để đảm bảo tính lặp lại và minh bạch — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 317,
      "orig_num": 317,
      "chapter": 1,
      "question": "Which of the following measures is best suited for reporting results to an audience?",
      "options": [
        {
          "letter": "A",
          "text": "Standard deviation"
        },
        {
          "letter": "B",
          "text": "Variance"
        },
        {
          "letter": "C",
          "text": "Mode"
        },
        {
          "letter": "D",
          "text": "Median"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trung vị (*Median*) ít bị méo bởi các giá trị ngoại lai (*outliers*) và trực quan, dễ hiểu hơn nhiều với khán giả phổ thông so với phương sai (*variance*) hay độ lệch chuẩn (*standard deviation*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 318,
      "orig_num": 318,
      "chapter": 1,
      "question": "A hospital dataset protects whether an individual has had either a stroke, heart attack, or staph infection. The individual may still be harmed via dataset",
      "options": [
        {
          "letter": "A",
          "text": "group inclusion"
        },
        {
          "letter": "B",
          "text": "privacy columns"
        },
        {
          "letter": "C",
          "text": "k-anonymity"
        },
        {
          "letter": "D",
          "text": "security issues"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Ngay cả khi che giấu bệnh cụ thể, chỉ riêng việc một cá nhân xuất hiện trong tập dữ liệu bệnh viện chuyên khoa (nhóm bệnh nặng) đã đủ gây tổn hại quyền riêng tư thông qua suy luận thuộc nhóm (*group inclusion*) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 319,
      "orig_num": 319,
      "chapter": 1,
      "question": "Which of the following are important factors to consider when developing a media campaign? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "The environment in which the campaign will be launched"
        },
        {
          "letter": "B",
          "text": "The effect the campaign has on the organization's bottom line"
        },
        {
          "letter": "C",
          "text": "The time-sensitive nature of communication in the campaign"
        },
        {
          "letter": "D",
          "text": "The risks that will be talked about in the campaign"
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Khi xây dựng chiến dịch truyền thông báo chí, hai yếu tố quan trọng là bối cảnh/môi trường triển khai chiến dịch và tính nhạy cảm về thời gian (*time-sensitive nature*) của thông điệp — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 320,
      "orig_num": 320,
      "chapter": 1,
      "question": "Which of the following are pitfalls in communicating risks to the organization? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Having a disjoined message."
        },
        {
          "letter": "B",
          "text": "Following up messaging with an audience."
        },
        {
          "letter": "C",
          "text": "Not paying attention to the flow of messaging."
        },
        {
          "letter": "D",
          "text": "Coordinating a message between departments."
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Hai cạm bẫy khi truyền đạt rủi ro trong tổ chức là thông điệp rời rạc, thiếu nhất quán (*disjoined message*) và không chú ý đến luồng truyền thông (*flow of messaging*) — còn B và D là thực hành tốt — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 321,
      "orig_num": 321,
      "chapter": 1,
      "question": "Which of the following best describes what an algorithm is?",
      "options": [
        {
          "letter": "A",
          "text": "a recipe that a computer uses to solve problems"
        },
        {
          "letter": "B",
          "text": "a type of process a human uses to write down what steps need to happen to get a problem solved"
        },
        {
          "letter": "C",
          "text": "a type of computer that calculates problem-solving methods"
        },
        {
          "letter": "D",
          "text": "a list of ingredients a computer uses to generate problems to solve"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thuật toán (*algorithm*) được ví như một \"công thức từng bước\" (*recipe*) mà máy tính sử dụng để giải quyết bài toán — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 322,
      "orig_num": 322,
      "chapter": 1,
      "question": "Which of the following are key principles of privacy by design? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Organizations must incorporate privacy protections throughout the project lifecycle."
        },
        {
          "letter": "B",
          "text": "Organizations must not expose the operational practices and technologies used to protect user privacy."
        },
        {
          "letter": "C",
          "text": "Organizations must keep the focus of privacy protections on the business rather than the user."
        },
        {
          "letter": "D",
          "text": "Organizations must be proactive in protecting against privacy risks, not reactive."
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Trích trực tiếp từ 7 Nguyên tắc nền tảng của Ann Cavoukian: Nguyên tắc 1 (*Proactive not Reactive*) và Nguyên tắc 5 (*End-to-End Security — Full Lifecycle Protection*) — [Privacy by Design — Ann Cavoukian](https://www.sfu.ca/~palys/Cavoukian-2011-PrivacyByDesign-7FoundationalPrinciples.pdf)."
    },
    {
      "id": 323,
      "orig_num": 323,
      "chapter": 1,
      "question": "When building a predictive model, what is the goal of the deployment phase?",
      "options": [
        {
          "letter": "A",
          "text": "To plug in 40% of your dataset, testing the model's accuracy"
        },
        {
          "letter": "B",
          "text": "To use the model in real-life predictions, monitoring the error rate and accuracy"
        },
        {
          "letter": "C",
          "text": "To get the model to accept new inputs, train, and repeat training until it finds a better curve"
        },
        {
          "letter": "D",
          "text": "To specify the type of algorithm the model should use and make sure the data is cleaned/formatted"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Giai đoạn triển khai (*deployment phase*) đưa mô hình vào dự đoán thực tế đồng thời liên tục giám sát tỷ lệ lỗi và độ chính xác — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 324,
      "orig_num": 324,
      "chapter": 1,
      "question": "A model that makes more mistakes by moving its decision threshold down 40% of its worthiness metric will be potentially",
      "options": [
        {
          "letter": "A",
          "text": "more accurate and fairer"
        },
        {
          "letter": "B",
          "text": "less accurate and less fair"
        },
        {
          "letter": "C",
          "text": "fairer but less accurate"
        },
        {
          "letter": "D",
          "text": "less fair but more accurate"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Do sự đánh đổi Pareto giữa công bằng và độ chính xác, hạ ngưỡng quyết định để cân bằng tỷ lệ giữa các nhóm khiến mô hình công bằng hơn (*fairer*) nhưng kém chính xác hơn (*less accurate*) — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 325,
      "orig_num": 325,
      "chapter": 1,
      "question": "Which subset of transparency involves describing the system to a non-expert?",
      "options": [
        {
          "letter": "A",
          "text": "Explainability"
        },
        {
          "letter": "B",
          "text": "Interpretability"
        },
        {
          "letter": "C",
          "text": "Auditability"
        },
        {
          "letter": "D",
          "text": "Useability"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "*Explainability* (khả năng giải thích) tập trung diễn giải hoạt động và quyết định của hệ thống bằng ngôn ngữ dễ hiểu cho người không chuyên (*non-expert*), khác với *interpretability* thiên về cơ chế toán học nội tại — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 326,
      "orig_num": 326,
      "chapter": 1,
      "question": "Which of the following are important elements of the data minimization principle? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Only collect data that is strictly necessary"
        },
        {
          "letter": "B",
          "text": "Only keep data for as long as it is needed"
        },
        {
          "letter": "C",
          "text": "Only delete data that can be easily replaced"
        },
        {
          "letter": "D",
          "text": "Only compress data that needs to be kept as small as possible"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Tối thiểu hóa dữ liệu (GDPR Điều 5) gồm chỉ thu thập dữ liệu thực sự cần thiết và chỉ lưu giữ trong đúng thời gian cần thiết — [ICO — Data Minimisation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/)."
    },
    {
      "id": 327,
      "orig_num": 327,
      "chapter": 1,
      "question": "Which organizational resource is most commonly used in terms of fostering an ethical organizational culture?",
      "options": [
        {
          "letter": "A",
          "text": "Physical resources"
        },
        {
          "letter": "B",
          "text": "Informational resources"
        },
        {
          "letter": "C",
          "text": "Financial resources"
        },
        {
          "letter": "D",
          "text": "Human resources"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Nguồn nhân lực (*Human resources* — tuyển dụng, đào tạo, đánh giá, khen thưởng) là nguồn lực tổ chức được sử dụng phổ biến nhất để nuôi dưỡng văn hóa đạo đức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 328,
      "orig_num": 328,
      "chapter": 1,
      "question": "Which of the following would be the most beneficial stage to hold ethical risk reviews for a new project that your team is undertaking?",
      "options": [
        {
          "letter": "A",
          "text": "Development"
        },
        {
          "letter": "B",
          "text": "Deployment"
        },
        {
          "letter": "C",
          "text": "Design"
        },
        {
          "letter": "D",
          "text": "Conception"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Rà soát rủi ro đạo đức mang lại lợi ích cao nhất ngay từ giai đoạn hình thành ý tưởng (*Conception*), trước cả khi thiết kế hay lập trình, giúp tránh chi phí sửa sai lớn về sau — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 329,
      "orig_num": 329,
      "chapter": 1,
      "question": "Which of the following presents the most important argument for why we need to consider the impact of AI on labor in the design, development, and deployment of data-driven technology?",
      "options": [
        {
          "letter": "A",
          "text": "There is still a need for human workers in human-in-the-loop mechanisms."
        },
        {
          "letter": "B",
          "text": "The organization would like to avoid having to deal with union concerns."
        },
        {
          "letter": "C",
          "text": "There may be an impact on worker productivity if they are not included in all phases."
        },
        {
          "letter": "D",
          "text": "There might be potential labor rights and human rights violations."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Lý do đạo đức trọng yếu nhất khi xét tác động của AI lên lao động là nguy cơ vi phạm quyền lao động và quyền con người (*labor rights and human rights violations*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 330,
      "orig_num": 330,
      "chapter": 1,
      "question": "Which of the following is a potential benefit of having an ethical organizational culture?",
      "options": [
        {
          "letter": "A",
          "text": "More employees are likely to switch careers."
        },
        {
          "letter": "B",
          "text": "Employees will feel a sense of responsibility and loyalty."
        },
        {
          "letter": "C",
          "text": "Employees are more likely to listen to their superiors."
        },
        {
          "letter": "D",
          "text": "The company will get an increase in stock value."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Văn hóa tổ chức đạo đức giúp nhân viên gia tăng tinh thần trách nhiệm và lòng trung thành (*responsibility and loyalty*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 331,
      "orig_num": 331,
      "chapter": 1,
      "question": "Which of the following are typically true when comparing the LIME tool with the SHAP tool? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "LIME supports fewer types of models than SHAP."
        },
        {
          "letter": "B",
          "text": "LIME supports more programming languages than SHAP."
        },
        {
          "letter": "C",
          "text": "LIME outputs results faster than SHAP."
        },
        {
          "letter": "D",
          "text": "LIME is less accurate than SHAP."
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "LIME xấp xỉ tuyến tính cục bộ nên chạy nhanh hơn SHAP, nhưng thiếu tính nhất quán toán học và kém chính xác hơn SHAP (dựa trên giá trị Shapley trong lý thuyết trò chơi) — [LIME vs SHAP Comparative Analysis](https://medium.com/@lubah_99345/lets-talk-xai-a-comparative-analysis-of-lime-and-shap-c32b92e65070)."
    },
    {
      "id": 332,
      "orig_num": 332,
      "chapter": 1,
      "question": "Which type of kurtosis is most likely to indicate the strong presence of outliers?",
      "options": [
        {
          "letter": "A",
          "text": "Mesokurtic"
        },
        {
          "letter": "B",
          "text": "Repokurtic"
        },
        {
          "letter": "C",
          "text": "Leptokurtic"
        },
        {
          "letter": "D",
          "text": "Platykurtic"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Phân phối nhọn/đuôi dày (*Leptokurtic*, độ nhọn cao hơn phân phối chuẩn) báo hiệu xác suất xuất hiện nhiều giá trị ngoại lai (*outliers*) ở hai đuôi — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 333,
      "orig_num": 333,
      "chapter": 1,
      "question": "Which of the following describes the AI Fairness 360 project?",
      "options": [
        {
          "letter": "A",
          "text": "An open source library that evaluates models for bias and provides mitigation tactics to reduce that bias."
        },
        {
          "letter": "B",
          "text": "A checklist for machine learning practitioners to follow when training fair AI models."
        },
        {
          "letter": "C",
          "text": "A global initiative that promotes fairness in AI through seminars, conferences, and other community-driven activities."
        },
        {
          "letter": "D",
          "text": "An AI product that represents a completely fair model for AI practitioners to use as a benchmark."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**AI Fairness 360 (AIF360)** (do IBM Research khởi xướng, thuộc LF AI) là thư viện mã nguồn mở cung cấp hơn 70 chỉ số đo thiên lệch và các thuật toán giảm thiểu thiên lệch — [AI Fairness 360](https://ai-fairness-360.org/)."
    },
    {
      "id": 334,
      "orig_num": 334,
      "chapter": 1,
      "question": "Which of the following describes the purpose of SIEM?",
      "options": [
        {
          "letter": "A",
          "text": "To launch simulated attacks on systems and networks."
        },
        {
          "letter": "B",
          "text": "To access and assign severity scores to flaws in software or hardware."
        },
        {
          "letter": "C",
          "text": "To aggregate alerts from disparate sources into a single analysis platform."
        },
        {
          "letter": "D",
          "text": "To protect the confidentiality and integrity of data as it is transmitted over a network."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Hệ thống SIEM thu thập và tổng hợp nhật ký/cảnh báo bảo mật từ nhiều nguồn phân tán về một nền tảng phân tích tập trung — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 335,
      "orig_num": 335,
      "chapter": 1,
      "question": "If a coin is flipped, which of the following would ensure \"yes/no\" data is private while still remaining useful?",
      "options": [
        {
          "letter": "A",
          "text": "heads for yes, tails for no"
        },
        {
          "letter": "B",
          "text": "heads for fake answer, tails for true answer"
        },
        {
          "letter": "C",
          "text": "heads for true answer, tails for random answer"
        },
        {
          "letter": "D",
          "text": "heads for random answer, tails for yes"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Cơ chế trả lời ngẫu nhiên (*randomized response*): tung đồng xu, mặt ngửa (*heads*) trả lời thật, mặt sấp (*tails*) trả lời ngẫu nhiên — bảo vệ quyền riêng tư cá nhân nhưng vẫn ước lượng chính xác tỷ lệ tổng thể — [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 336,
      "orig_num": 336,
      "chapter": 1,
      "question": "Which of the following metrics is used to evaluate a linear regression machine learning model?",
      "options": [
        {
          "letter": "A",
          "text": "Goodhart's Law"
        },
        {
          "letter": "B",
          "text": "Accuracy"
        },
        {
          "letter": "C",
          "text": "Cost function"
        },
        {
          "letter": "D",
          "text": "Receiver operating characteristic (ROC)"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Mô hình hồi quy tuyến tính được đánh giá bằng hàm mất mát (*Cost function* như MSE/RMSE); còn Accuracy và ROC dùng cho phân loại — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 337,
      "orig_num": 337,
      "chapter": 1,
      "question": "What shared principle from ethical frameworks in intellectual property often at odds with?",
      "options": [
        {
          "letter": "A",
          "text": "privacy"
        },
        {
          "letter": "B",
          "text": "Safety"
        },
        {
          "letter": "C",
          "text": "Security"
        },
        {
          "letter": "D",
          "text": "Transparency/explainability"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Quyền sở hữu trí tuệ/bí mật thương mại (IP) thường xung đột trực tiếp với yêu cầu minh bạch và giải thích (*Transparency/explainability*) vì doanh nghiệp ngại tiết lộ thuật toán — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 338,
      "orig_num": 338,
      "chapter": 1,
      "question": "Which of the following can help mitigate unwillingness to accept feedback?",
      "options": [
        {
          "letter": "A",
          "text": "Engage in cultural awareness and cultural sensitivity."
        },
        {
          "letter": "B",
          "text": "Create and participate in a risk culture."
        },
        {
          "letter": "C",
          "text": "Communicate the importance of feedback in refining a product."
        },
        {
          "letter": "D",
          "text": "Communicate regularly about the culture values."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Giải thích rõ tầm quan trọng của phản hồi trong việc hoàn thiện sản phẩm giúp giảm tâm lý ngại tiếp nhận góp ý — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 339,
      "orig_num": 339,
      "chapter": 1,
      "question": "How does a smart contract differ from a traditional contract?",
      "options": [
        {
          "letter": "A",
          "text": "Smart contracts eliminate the need for a central authority."
        },
        {
          "letter": "B",
          "text": "Smart contracts are more effective than traditional contracts."
        },
        {
          "letter": "C",
          "text": "Smart contracts guarantee that all parties are anonymous."
        },
        {
          "letter": "D",
          "text": "Smart contracts serve a different purpose than traditional contracts."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Hợp đồng thông minh (*smart contracts*) trên blockchain tự động thực thi điều khoản mà không cần cơ quan trung gian tập trung (*central authority*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 340,
      "orig_num": 340,
      "chapter": 1,
      "question": "You have collected social media posts with a specific hashtag for an analysis of the words used in the post. What kind of data is that?",
      "options": [
        {
          "letter": "A",
          "text": "Unstructured"
        },
        {
          "letter": "B",
          "text": "Structured"
        },
        {
          "letter": "C",
          "text": "Semi-Structured"
        },
        {
          "letter": "D",
          "text": "Data Structured"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Văn bản tự do trong các bài đăng mạng xã hội là dữ liệu phi cấu trúc (*Unstructured data*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 341,
      "orig_num": 341,
      "chapter": 1,
      "question": "A type of artificial intelligence that outperforms humans in some defined task is known as",
      "options": [
        {
          "letter": "A",
          "text": "General AI"
        },
        {
          "letter": "B",
          "text": "Narrow AI"
        },
        {
          "letter": "C",
          "text": "AEI"
        },
        {
          "letter": "D",
          "text": "Special AI"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "AI hẹp (*Narrow AI*) vượt trội con người trong một tác vụ xác định cụ thể (ví dụ chơi cờ vây, nhận diện ảnh) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 342,
      "orig_num": 342,
      "chapter": 1,
      "question": "Which type of fairness would make sense when dividing tickets evenly between groups?",
      "options": [
        {
          "letter": "A",
          "text": "equality of false positives"
        },
        {
          "letter": "B",
          "text": "error rate parity"
        },
        {
          "letter": "C",
          "text": "statistical parity"
        },
        {
          "letter": "D",
          "text": "equality of prediction rate"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khi phân bổ ngẫu nhiên hoặc chia đều vé giữa các nhóm (không dựa trên năng lực/merit), *statistical parity* là tiêu chuẩn công bằng phù hợp nhất — [ITE303c Verified Bank](https://www.docsity.com/en/docs/ite303c-exam-questions-and-answers-with-verified-solutions-gojarxriz9/14507050/)."
    },
    {
      "id": 343,
      "orig_num": 343,
      "chapter": 1,
      "question": "An unfair model will by nature",
      "options": [
        {
          "letter": "A",
          "text": "optimize for making the fewest decisions"
        },
        {
          "letter": "B",
          "text": "try to balance groups automatically"
        },
        {
          "letter": "C",
          "text": "optimize for making the most errors"
        },
        {
          "letter": "D",
          "text": "optimize for making the fewest mistakes"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Một mô hình thuần túy tối ưu hóa độ chính xác tổng thể (tức *optimize for making the fewest mistakes*) mà không có ràng buộc công bằng sẽ tự nhiên trở nên bất công với các nhóm thiểu số — [ITE303c Verified Bank](https://www.docsity.com/en/docs/ite303c-exam-questions-and-answers-with-verified-solutions-gojarxriz9/14507050/)."
    },
    {
      "id": 344,
      "orig_num": 344,
      "chapter": 1,
      "question": "What does the American Medical Association (AMA) say the \"A\" in AI should stand for?",
      "options": [
        {
          "letter": "A",
          "text": "Amplified"
        },
        {
          "letter": "B",
          "text": "Augmented"
        },
        {
          "letter": "C",
          "text": "Artificial"
        },
        {
          "letter": "D",
          "text": "Auditability"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Hiệp hội Y khoa Hoa Kỳ (AMA) sử dụng thuật ngữ **Augmented Intelligence** (trí tuệ tăng cường) để nhấn mạnh AI hỗ trợ nâng cao năng lực bác sĩ chứ không thay thế con người — [American Medical Association — Augmented Intelligence in Medicine](https://www.ama-assn.org/practice-management/digital-health/augmented-intelligence-medicine)."
    },
    {
      "id": 345,
      "orig_num": 345,
      "chapter": 1,
      "question": "A \"purposefully biased\" algorithm used to identify unfair attributes is known as _____",
      "options": [
        {
          "letter": "A",
          "text": "an aggregate algorithm"
        },
        {
          "letter": "B",
          "text": "a predictive model"
        },
        {
          "letter": "C",
          "text": "an adversarial algorithm"
        },
        {
          "letter": "D",
          "text": "a discriminatory algorithm"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thuật toán đối nghịch (*adversarial algorithm*) được cố ý tạo thiên lệch (*purposefully biased*) để kiểm thử và phát hiện điểm yếu bất công của mô hình hộp đen — [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 346,
      "orig_num": 346,
      "chapter": 1,
      "question": "What make ethics training effective?",
      "options": [
        {
          "letter": "A",
          "text": "Keep sessions short and focused."
        },
        {
          "letter": "B",
          "text": "Keep sessions interactive."
        },
        {
          "letter": "C",
          "text": "Keep the content simple and direct."
        },
        {
          "letter": "D",
          "text": "All of the others"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Đào tạo đạo đức hiệu quả khi các buổi học ngắn gọn và tập trung (A), có tính tương tác cao (B), và nội dung đơn giản, trực tiếp (C) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 347,
      "orig_num": 347,
      "chapter": 1,
      "question": "Which of the following constitute internal stakeholders in the context of a code of ethics?",
      "options": [
        {
          "letter": "A",
          "text": "Regulators"
        },
        {
          "letter": "B",
          "text": "Designers"
        },
        {
          "letter": "C",
          "text": "Data subjects"
        },
        {
          "letter": "D",
          "text": "Policymakers"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Nhà thiết kế (*Designers*) là nhân sự bên trong tổ chức (*internal stakeholders*), còn cơ quan quản lý, chủ thể dữ liệu và nhà hoạch định chính sách đều là bên ngoài — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 348,
      "orig_num": 348,
      "chapter": 1,
      "question": "What kind of shape does a normal distribution take on when plotted in histogram?",
      "options": [
        {
          "letter": "A",
          "text": "Tail shape"
        },
        {
          "letter": "B",
          "text": "Square shape"
        },
        {
          "letter": "C",
          "text": "Bell shape"
        },
        {
          "letter": "D",
          "text": "Tree shape"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Phân phối chuẩn (*normal distribution*) có dạng hình chuông đối xứng (*bell shape*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 349,
      "orig_num": 349,
      "chapter": 1,
      "question": "Which of the following are common key performance indicators (KPIs) within dashboards of data-driven systems? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Operating cashflow forecast"
        },
        {
          "letter": "B",
          "text": "Performance metrics, such as accuracy and cost functions"
        },
        {
          "letter": "C",
          "text": "Earnings before interest, taxes, depreciation, and amortization (EBITDA)"
        },
        {
          "letter": "D",
          "text": "Model training time"
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Dashboard giám sát hệ thống dữ liệu/ML theo dõi các KPI kỹ thuật như chỉ số hiệu năng mô hình (accuracy, cost function) và thời gian huấn luyện mô hình (A, C là chỉ số tài chính doanh nghiệp) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 350,
      "orig_num": 350,
      "chapter": 1,
      "question": "Which of the following sources does a SIEM system typically pull data from? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "System event logs"
        },
        {
          "letter": "B",
          "text": "Encrypted personal data"
        },
        {
          "letter": "C",
          "text": "Personnel emails"
        },
        {
          "letter": "D",
          "text": "Network intrusion detection alerts"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "SIEM thu thập nhật ký sự kiện hệ thống (*system event logs*) và cảnh báo phát hiện xâm nhập mạng (*IDS alerts*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 351,
      "orig_num": 351,
      "chapter": 1,
      "question": "Which of the following best describes the use case for zero-knowledge protocols (ZKPs)?",
      "options": [
        {
          "letter": "A",
          "text": "Choosing what to do when you have zero knowledge of a subject"
        },
        {
          "letter": "B",
          "text": "Being made aware of when the battery in a product is past its zero point"
        },
        {
          "letter": "C",
          "text": "Proving that something exists, but not the specifics"
        },
        {
          "letter": "D",
          "text": "Handling divide-by-zero errors in computing software"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Bằng chứng không tiết lộ tri thức (*Zero-Knowledge Proofs / Protocols*) cho phép một bên chứng minh mình biết một sự thật/điều kiện là đúng mà không cần tiết lộ bất kỳ thông tin chi tiết nào của nó — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 352,
      "orig_num": 352,
      "chapter": 1,
      "question": "How can you leverage emerging technologies like AI in disaster recovery plans (DRP)?",
      "options": [
        {
          "letter": "A",
          "text": "By using data-driven techniques to inform the strategies behind the DRP."
        },
        {
          "letter": "B",
          "text": "By using natural language processing (NLP) techniques to ensure the DRP document is understandable and free of typographic errors."
        },
        {
          "letter": "C",
          "text": "By using deep learning techniques to bolster the organization's defense against disasters."
        },
        {
          "letter": "D",
          "text": "By using AI decision-making systems to decide whether or not a DRP is necessary for your organization."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "AI và kỹ thuật dựa trên dữ liệu giúp phân tích rủi ro, mô phỏng kịch bản và định hướng chiến lược trong Kế hoạch khôi phục sau thảm họa (DRP) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 353,
      "orig_num": 353,
      "chapter": 1,
      "question": "In 2019, _____% of equity-futures and cash-equity trades were executed by algorithms",
      "options": [
        {
          "letter": "A",
          "text": "1-5%"
        },
        {
          "letter": "B",
          "text": "80-90%"
        },
        {
          "letter": "C",
          "text": "20-30%"
        },
        {
          "letter": "D",
          "text": "11-17%"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo số liệu trích dẫn trong khóa học ITE303c/ITE302c (từ báo cáo thị trường tài chính năm 2019), **80–90%** giao dịch hợp đồng tương lai cổ phiếu và cổ phiếu giao ngay được thực hiện tự động bởi thuật toán — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 354,
      "orig_num": 354,
      "chapter": 1,
      "question": "When building a predictive model, what is the goal of the develop phase?",
      "options": [
        {
          "letter": "A",
          "text": "To plug in 40% of your dataset, testing the model's accuracy"
        },
        {
          "letter": "B",
          "text": "To get the model's error function below an acceptable percentage"
        },
        {
          "letter": "C",
          "text": "To specify the type of algorithm the model should use and make sure the data is cleaned/formatted"
        },
        {
          "letter": "D",
          "text": "To get the model to accept new inputs, train, and repeat training until it finds a better curve"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Giai đoạn phát triển (*develop phase*) trước khi huấn luyện có nhiệm vụ chọn loại thuật toán và làm sạch/định dạng dữ liệu đầu vào — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 355,
      "orig_num": 355,
      "chapter": 1,
      "question": "Which of the following best describes why data is sometimes compared to oil? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Data can be easily monopolized."
        },
        {
          "letter": "B",
          "text": "Data can damage the environment."
        },
        {
          "letter": "C",
          "text": "Data can be monetarily valuable."
        },
        {
          "letter": "D",
          "text": "Data can fuel algorithmic technologies."
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "Dữ liệu được ví như \"dầu mỏ mới\" vì nó có giá trị kinh tế rất lớn (*monetarily valuable*) và đóng vai trò nhiên liệu vận hành các công nghệ thuật toán (*fuel algorithmic technologies*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 356,
      "orig_num": 356,
      "chapter": 1,
      "question": "How is a Machine Learning (ML) system different from Deep Learning (DL) system?",
      "options": [
        {
          "letter": "A",
          "text": "A ML system learns from its mistakes."
        },
        {
          "letter": "B",
          "text": "A ML system does all of the feature extraction and classification."
        },
        {
          "letter": "C",
          "text": "A ML system needs a human to provide the feature extraction."
        },
        {
          "letter": "D",
          "text": "A ML system does not needs input data."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Điểm khác biệt cốt lõi là Học máy truyền thống (ML) cần con người trích xuất đặc trưng (*feature extraction*), còn Học sâu (DL) tự động học và trích xuất đặc trưng qua nhiều lớp mạng nơ-ron — [CertNexus CEET Exam Key](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l-1/20647078/)."
    },
    {
      "id": 357,
      "orig_num": 357,
      "chapter": 1,
      "question": "Which of the following are advantages to adopting standards frameworks like ISO 27000? (Select two.)",
      "options": [
        {
          "letter": "A",
          "text": "Formal certification processes that provide competitive advantage"
        },
        {
          "letter": "B",
          "text": "Technology-specific focus and precise implementation instructions"
        },
        {
          "letter": "C",
          "text": "Regulatory weight and legal enforcement"
        },
        {
          "letter": "D",
          "text": "International support, recognition, and involvement"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Bộ tiêu chuẩn ISO/IEC 27000 mang lại quy trình chứng nhận chính thức tạo lợi thế cạnh tranh và được công nhận/hỗ trợ rộng rãi trên toàn cầu (tiêu chuẩn ISO mang tính trung lập công nghệ và tự nguyện, không phải luật cưỡng chế) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 358,
      "orig_num": 358,
      "chapter": 1,
      "question": "In AI, the principle of privacy is most commonly referred to in the context of which of the following concepts?",
      "options": [
        {
          "letter": "A",
          "text": "Data protection"
        },
        {
          "letter": "B",
          "text": "Transparency"
        },
        {
          "letter": "C",
          "text": "Personal protection"
        },
        {
          "letter": "D",
          "text": "Human control"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong các khung đạo đức AI, quyền riêng tư (*privacy*) thường được đề cập phổ biến nhất gắn với khái niệm bảo vệ dữ liệu (*Data protection*) — [CertNexus CEET Exam Key](https://www.studocu.vn/vn/document/dai-hoc-fpt-ha-noi/ethics-in-it/ite302c-exam-preparation-guide-for-pearson-vue-certification/157748031)."
    },
    {
      "id": 359,
      "orig_num": 359,
      "chapter": 1,
      "question": "A goal of a fair model's accuracy standards is to",
      "options": [
        {
          "letter": "A",
          "text": "minimize the error rate as long as parity is obtained"
        },
        {
          "letter": "B",
          "text": "minimize the fairness score as long as the error rate isn't affected"
        },
        {
          "letter": "C",
          "text": "minimize the quality metrics as long as the quantity metrics aren't affected"
        },
        {
          "letter": "D",
          "text": "minimize the error rate as long as the training data isn't affected"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Mục tiêu tối ưu hóa có ràng buộc của mô hình công bằng là giảm thiểu tỷ lệ sai số (*minimize the error rate*) miễn là vẫn đạt được tiêu chuẩn công bằng/ngang bằng (*parity is obtained*) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 360,
      "orig_num": 360,
      "chapter": 1,
      "question": "How could a board of ethics be an example of ethic washing?",
      "options": [
        {
          "letter": "A",
          "text": "If it has a wide variety of stakeholders."
        },
        {
          "letter": "B",
          "text": "If it has a narrow list of values to guide its decisions."
        },
        {
          "letter": "C",
          "text": "If it has no power to institute change."
        },
        {
          "letter": "D",
          "text": "If it has a large number of stakeholders."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Một hội đồng đạo đức trở thành hình thức *ethics washing* nếu nó chỉ mang tính trang trí mà không có thực quyền tạo ra thay đổi (*no power to institute change*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 361,
      "orig_num": 361,
      "chapter": 1,
      "question": "What does a leadership champion do?",
      "options": [
        {
          "letter": "A",
          "text": "Make decisions based on company values even in the face of adversity."
        },
        {
          "letter": "B",
          "text": "Make decisions based on their personal opinions."
        },
        {
          "letter": "C",
          "text": "Make decisions based on their popularity."
        },
        {
          "letter": "D",
          "text": "Make decisions based on the brand name of the company."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Người tiên phong đạo đức ở cấp lãnh đạo (*leadership champion*) kiên định ra quyết định dựa trên giá trị của công ty ngay cả khi đối mặt nghịch cảnh hay áp lực — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 362,
      "orig_num": 362,
      "chapter": 1,
      "question": "How is employee voice different than open door policy?",
      "options": [
        {
          "letter": "A",
          "text": "Open door policy follows up with people to show how changes were implemented based on their communication."
        },
        {
          "letter": "B",
          "text": "Employee voice follows up with the people to show how changes were implemented based on their communication."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khác với *open door policy*, cơ chế *employee voice* (tiếng nói nhân viên) có vòng phản hồi ngược lại cho nhân viên thấy các góp ý của họ đã được chuyển hóa thành thay đổi cụ thể như thế nào — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 363,
      "orig_num": 363,
      "chapter": 1,
      "question": "Why is accountability an important principle to include in governance structures for data-driven technologies?",
      "options": [
        {
          "letter": "A",
          "text": "Accountability in governance structures encourages all employees to feel responsible for building trustworthy systems."
        },
        {
          "letter": "B",
          "text": "Accountability in governance structures encourages employees to put business needs first."
        },
        {
          "letter": "C",
          "text": "Accountability in governance structures encourages management to hold employees accountable for their actions."
        },
        {
          "letter": "D",
          "text": "Accountability in governance structures encourages some key employees to put business needs first."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trách nhiệm giải trình trong cơ cấu quản trị khuyến khích toàn thể nhân viên ý thức trách nhiệm xây dựng hệ thống đáng tin cậy — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 364,
      "orig_num": 364,
      "chapter": 1,
      "question": "A major limitation of using explainable, adjustable algorithms is that users tend to make ________ decisions",
      "options": [
        {
          "letter": "A",
          "text": "selfish"
        },
        {
          "letter": "B",
          "text": "socially conscious"
        },
        {
          "letter": "C",
          "text": "malicious"
        },
        {
          "letter": "D",
          "text": "private"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Khi thuật toán dễ giải thích và cho phép tự điều chỉnh, người dùng có xu hướng tối ưu hóa lợi ích cá nhân (*selfish decisions*), có thể gây hại đến kết quả chung của cả cộng đồng — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://brainly.com/question/43652059)."
    },
    {
      "id": 365,
      "orig_num": 365,
      "chapter": 1,
      "question": "A disruptive user on a social media site is subjected to a shadow ban. Which of the following might be an indication of that shadow ban?",
      "options": [
        {
          "letter": "A",
          "text": "A user logs in one day to find that they have been asked to discontinue their disruptive behavior, or they will be banned."
        },
        {
          "letter": "B",
          "text": "A user logs in one day to find that their posting privileges have been revoked."
        },
        {
          "letter": "C",
          "text": "A user logs in one day to find a message from a site administrator saying that the user has been banned."
        },
        {
          "letter": "D",
          "text": "A user logs in one day to find that they are able to post, but receive no direct responses."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "*Shadow ban* (cấm ẩn) khiến người dùng vẫn đăng bài bình thường nhưng nội dung của họ bị ẩn khỏi cộng đồng mà không có thông báo chính thức — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 366,
      "orig_num": 366,
      "chapter": 1,
      "question": "Which of the following elements constitute PII? (Select two.)",
      "options": [
        {
          "letter": "A",
          "text": "Cookies and tokens"
        },
        {
          "letter": "B",
          "text": "Passport numbers"
        },
        {
          "letter": "C",
          "text": "Device IDs"
        },
        {
          "letter": "D",
          "text": "Telephone numbers"
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Số hộ chiếu (*passport numbers*) và số điện thoại (*telephone numbers*) là thông tin định danh cá nhân (PII) trực tiếp gắn với danh tính cá nhân (cookies/tokens và device IDs là định danh kỹ thuật/thiết bị) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 367,
      "orig_num": 367,
      "chapter": 1,
      "question": "Management asks someone to do a data-related task. Which of the following would likely be ethically problematic? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Manipulate data or alter its interpretation."
        },
        {
          "letter": "B",
          "text": "Aggregate data together."
        },
        {
          "letter": "C",
          "text": "Change data to another format."
        },
        {
          "letter": "D",
          "text": "Delete any erroneous data."
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Nguyên tắc toàn vẹn dữ liệu và minh bạch xử lý dữ liệu lỗi trong [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/).\nLưu ý: Thao túng/bóp méo diễn giải dữ liệu (A) rõ ràng vi phạm đạo đức; việc tự ý xóa dữ liệu lỗi (D) mà không ghi nhận/kiểm toán làm sai lệch tính toàn vẹn và minh bạch của tập dữ liệu, trong khi tổng hợp (B) và chuyển đổi định dạng (C) là thao tác kỹ thuật chuẩn."
    },
    {
      "id": 368,
      "orig_num": 368,
      "chapter": 1,
      "question": "A training set based on feeding 60% of data, validating on 20% of data, and then designing multiple tests for the remaining 20% of data is referred to as an",
      "options": [
        {
          "letter": "A",
          "text": "predictive training set"
        },
        {
          "letter": "B",
          "text": "false positive set"
        },
        {
          "letter": "C",
          "text": "optimized training set"
        },
        {
          "letter": "D",
          "text": "classic training set"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong bài giảng ITE303c (MOOC 1 — Weekly Quiz 3), cách chia 60% train / 20% validation / 20% test với nhiều bài kiểm thử được gọi là *optimized training set* — [ITE303c Verified Bank](https://www.docsity.com/en/docs/ki-3-ai-ite303c-exam-questions-and-answers-with-verified-solutions-2025/14507077/)."
    },
    {
      "id": 369,
      "orig_num": 369,
      "chapter": 1,
      "question": "Which of the following describes why explainability is important?",
      "options": [
        {
          "letter": "A",
          "text": "It is necessary so that internal stakeholders can understand how a system works."
        },
        {
          "letter": "B",
          "text": "It provides interpretations of a system's actions."
        },
        {
          "letter": "C",
          "text": "It provides accountability and trust."
        },
        {
          "letter": "D",
          "text": "It enables you to explain a system for shareholder purposes."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Tầm quan trọng cốt lõi của khả năng giải thích (*explainability*) là tạo nền tảng cho trách nhiệm giải trình và lòng tin (*accountability and trust*) — [Berkman Klein Center — Principled AI](https://cyber.harvard.edu/publication/2020/principled-ai)."
    },
    {
      "id": 370,
      "orig_num": 370,
      "chapter": 1,
      "question": "Why does the trolley problem pose an ethical predicament?",
      "options": [
        {
          "letter": "A",
          "text": "You have to make a choice between two scenarios where choosing one leads to loss of life in the other."
        },
        {
          "letter": "B",
          "text": "There are so many potential outcomes that it becomes difficult to choose one that is most ethical."
        },
        {
          "letter": "C",
          "text": "The moral responsibility is split between you and the person controlling the trolley."
        },
        {
          "letter": "D",
          "text": "You as the actor don't have sufficient control over the circumstance."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Bài toán xe điện (*trolley problem*) đặt ra tình thế tiến thoái lưỡng nan vì mọi lựa chọn đều dẫn tới thiệt hại về mạng sống con người — [CertNexus CEET Exam Key](https://www.studocu.vn/vn/document/dai-hoc-fpt-ha-noi/ethics-in-it/ite302c-exam-preparation-guide-for-pearson-vue-certification/157748031)."
    },
    {
      "id": 371,
      "orig_num": 371,
      "chapter": 1,
      "question": "In fixing the Word2Vec model, we have an advantage over a traditional black box model in that",
      "options": [
        {
          "letter": "A",
          "text": "we can generate a fairness score"
        },
        {
          "letter": "B",
          "text": "we can decide which inputs to use"
        },
        {
          "letter": "C",
          "text": "we have access to the training data"
        },
        {
          "letter": "D",
          "text": "we can see the decision-making model"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khi khắc phục thiên lệch giới tính trong mô hình Word2Vec (như cặp *man:computer programmer :: woman:homemaker*), lợi thế so với mô hình hộp đen kín là ta có quyền truy cập vào dữ liệu huấn luyện (*we have access to the training data*) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 372,
      "orig_num": 372,
      "chapter": 1,
      "question": "Which of the following is a reason to engage external stakeholders during the development of internal and external ethics policies?",
      "options": [
        {
          "letter": "A",
          "text": "It can be used as an opportunity to demonstrate your ethical standpoints with both internal and external stakeholders"
        },
        {
          "letter": "B",
          "text": "It helps to reinforce the cultural and contextual values of the employees by getting external validation."
        },
        {
          "letter": "C",
          "text": "It can unearth new insights for how the products and services might be used in the target demographic community."
        },
        {
          "letter": "D",
          "text": "It acts as a shielding mechanism for accountability in case an ethical violation occurs in the future."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Tham vấn bên liên quan bên ngoài giúp phát hiện những góc nhìn mới về cách sản phẩm/dịch vụ thực sự được sử dụng trong cộng đồng mục tiêu — [CertNexus CEET](https://wayground.com/admin/quiz/65741af83ddfcc247ac604da/ite302c-9)."
    },
    {
      "id": 373,
      "orig_num": 373,
      "chapter": 1,
      "question": "Which of the following provide a user with more meaningful choices regarding how their data is being used? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Whether the data is used by a person of a certain gender"
        },
        {
          "letter": "B",
          "text": "Granular or modular control over data usage"
        },
        {
          "letter": "C",
          "text": "Opt-out/opt-in mechanisms"
        },
        {
          "letter": "D",
          "text": "The format that the data is stored in"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Kiểm soát chi tiết theo từng mô-đun (*granular/modular control*) và cơ chế chọn tham gia/từ chối (*opt-in/opt-out*) trao cho người dùng quyền lựa chọn thực chất về dữ liệu cá nhân — [Privacy by Design](https://www.sfu.ca/~palys/Cavoukian-2011-PrivacyByDesign-7FoundationalPrinciples.pdf) và [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 374,
      "orig_num": 374,
      "chapter": 1,
      "question": "Which of the following is a transparency risk of closed source software?",
      "options": [
        {
          "letter": "A",
          "text": "Closed source software may not be accessible to independent auditors."
        },
        {
          "letter": "B",
          "text": "Closed source software cannot be shared with business partners."
        },
        {
          "letter": "C",
          "text": "Closed source software includes obfuscated code that cannot be read by a human."
        },
        {
          "letter": "D",
          "text": "Closed source software cannot be reviewed by the organization that developed it."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Rủi ro minh bạch của phần mềm mã nguồn đóng (*closed source*) là các kiểm toán viên độc lập (*independent auditors*) không thể tiếp cận mã nguồn để kiểm tra thiên lệch hay lỗ hổng — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 375,
      "orig_num": 375,
      "chapter": 1,
      "question": "Which of the following accurately describes the measures of central tendency in a normal distribution?",
      "options": [
        {
          "letter": "A",
          "text": "The mean is higher than both the median and mode."
        },
        {
          "letter": "B",
          "text": "The median is equal to the mode, and both are higher than the mean."
        },
        {
          "letter": "C",
          "text": "The mode is higher than the mean, but lower than the median."
        },
        {
          "letter": "D",
          "text": "The mean, mode and median are the same."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong phân phối chuẩn đối xứng hoàn hảo, ba đại lượng xu hướng trung tâm (Mean = Median = Mode) hoàn toàn bằng nhau — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 376,
      "orig_num": 376,
      "chapter": 1,
      "question": "What are the attributes of an error function when training a predictive model",
      "options": [
        {
          "letter": "A",
          "text": "the percentage of data that is formatted properly"
        },
        {
          "letter": "B",
          "text": "the percentage of predictions that don't match actual outcomes"
        },
        {
          "letter": "C",
          "text": "the ratio of algorithm to curve in a predictive model"
        },
        {
          "letter": "D",
          "text": "the ratio of training data to actual data the model has consumed"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Hàm sai số (*error function*) đo lường tỷ lệ các dự đoán của mô hình không khớp với kết quả thực tế — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 377,
      "orig_num": 377,
      "chapter": 1,
      "question": "Game theory states that outcomes that are best for _____ can be obscured by outcomes best for _____",
      "options": [
        {
          "letter": "A",
          "text": "the dataset, the model"
        },
        {
          "letter": "B",
          "text": "the group, the dataset"
        },
        {
          "letter": "C",
          "text": "the group, the individual"
        },
        {
          "letter": "D",
          "text": "the model, the individual"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Lý thuyết trò chơi (như Thế tiến thoái lưỡng nan của người tù) chỉ ra rằng kết quả tốt nhất cho tập thể (*the group*) có thể bị che khuất/phá vỡ khi mỗi người chỉ chạy theo kết quả tốt nhất cho cá nhân (*the individual*) — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207) và [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 378,
      "orig_num": 378,
      "chapter": 1,
      "question": "An auditing model is an example of a ______ bias mitigation method",
      "options": [
        {
          "letter": "A",
          "text": "sub-processing"
        },
        {
          "letter": "B",
          "text": "in-processing"
        },
        {
          "letter": "C",
          "text": "post-processing"
        },
        {
          "letter": "D",
          "text": "pre-processing"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "[ITE303c Verified Bank](https://www.docsity.com/en/docs/ite303c-exam-questions-and-answers-with-verified-solutions-gojarxriz9/14507050/).\nLưu ý: Trong bộ đề ITE303c gốc, câu này đi kèm câu \"Which step in the fairness process would be most appropriate to introduce an auditing model?\" và đáp án chuẩn là **in-processing**; một số tài liệu khác xếp kiểm toán sau khi huấn luyện là **post-processing**. Theo chuẩn bài giảng ITE303c về *auditing model* tích hợp trong quá trình huấn luyện công bằng của Kearns & Roth, đáp án là **B. in-processing**."
    },
    {
      "id": 379,
      "orig_num": 379,
      "chapter": 1,
      "question": "The _________ theorem states that all models have the same error rate when averaged over all possible data generating distributions.",
      "options": [
        {
          "letter": "A",
          "text": "biased aggregate"
        },
        {
          "letter": "B",
          "text": "pareto efficiency"
        },
        {
          "letter": "C",
          "text": "zero handouts"
        },
        {
          "letter": "D",
          "text": "no free lunch"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Định lý *No Free Lunch* (Wolpert & Macready) phát biểu không có một thuật toán học máy nào vượt trội tuyệt đối trên mọi phân phối dữ liệu — khi lấy trung bình trên tất cả các phân phối có thể, mọi mô hình đều có tỷ lệ lỗi như nhau — [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 380,
      "orig_num": 380,
      "chapter": 1,
      "question": "A major downside to k-anonymity is that re-identification is possible with",
      "options": [
        {
          "letter": "A",
          "text": "expanding k values"
        },
        {
          "letter": "B",
          "text": "database leaks"
        },
        {
          "letter": "C",
          "text": "sensitive columns"
        },
        {
          "letter": "D",
          "text": "multiple datasets"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Hạn chế lớn của *k-anonymity* là kẻ tấn công vẫn có thể tái định danh cá nhân bằng cách kết hợp nhiều tập dữ liệu (*multiple datasets* — tấn công liên kết) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 381,
      "orig_num": 381,
      "chapter": 1,
      "question": "A benefit of glass-box models is that if an attribute is skewing the fairness of a decision, a human agent may choose to",
      "options": [
        {
          "letter": "A",
          "text": "alert the team"
        },
        {
          "letter": "B",
          "text": "trust it"
        },
        {
          "letter": "C",
          "text": "re-run the algorithm without it"
        },
        {
          "letter": "D",
          "text": "ignore it"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Với mô hình hộp kính (*glass-box* — minh bạch hoàn toàn), nếu phát hiện một thuộc tính đang làm sai lệch tính công bằng, con người có thể loại bỏ thuộc tính đó và chạy lại thuật toán (*re-run the algorithm without it*) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 382,
      "orig_num": 382,
      "chapter": 1,
      "question": "If you were to place the task \"Apply security patch to system\" on an attack tree diagram, what category would it be assigned to?",
      "options": [
        {
          "letter": "A",
          "text": "Threat"
        },
        {
          "letter": "B",
          "text": "Vector"
        },
        {
          "letter": "C",
          "text": "Control"
        },
        {
          "letter": "D",
          "text": "Controller"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong sơ đồ cây tấn công (*attack tree*), vá lỗi bảo mật là một biện pháp kiểm soát/phòng vệ (*Control*) nhằm ngăn chặn mối đe dọa — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 383,
      "orig_num": 383,
      "chapter": 1,
      "question": "Which of the following is an important concept to consider as part of building an organizational philosophy?",
      "options": [
        {
          "letter": "A",
          "text": "Adopting philosophies already created by other organizations"
        },
        {
          "letter": "B",
          "text": "Putting ethical principles into practice"
        },
        {
          "letter": "C",
          "text": "Considering internal stakeholder needs above all else"
        },
        {
          "letter": "D",
          "text": "Anticipating future implications of that philosophy"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Xây dựng triết lý tổ chức (*organizational philosophy*) đòi hỏi trọng tâm là biến các nguyên tắc đạo đức thành hành động thực tiễn (*putting ethical principles into practice*) — [CertNexus CEET](https://www.studocu.vn/vn/document/truong-dai-hoc-fpt/risk-management/quiz-coursera-quiz-coursera-quiz-coursera/15239745)."
    },
    {
      "id": 384,
      "orig_num": 384,
      "chapter": 1,
      "question": "A good example of empirical reflection in training data is",
      "options": [
        {
          "letter": "A",
          "text": "A true positive result that defies the training data set"
        },
        {
          "letter": "B",
          "text": "a model fails to recognize cultural differences due to incorrect attributes"
        },
        {
          "letter": "C",
          "text": "an image recognition model selects one face over another based on sample data"
        },
        {
          "letter": "D",
          "text": "an image recognition model cannot tell a difference between a photo of a dog and a photo of a photo of a dog"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Phản chiếu thực nghiệm (*empirical reflection*) thể hiện việc mô hình chỉ dựa trên các mẫu quan sát được trong dữ liệu huấn luyện mà không hiểu bản chất thực tế, nên không phân biệt được ảnh con chó thật với ảnh chụp lại bức ảnh con chó — [ITE303c Verified Bank](https://www.docsity.com/en/docs/ki-3-ai-ite303c-exam-questions-and-answers-with-verified-solutions-2025/14507077/)."
    },
    {
      "id": 385,
      "orig_num": 385,
      "chapter": 1,
      "question": "What is the Turing test used for?",
      "options": [
        {
          "letter": "A",
          "text": "To test whether an AI system is capable of tricking a person into thinking it's another person."
        },
        {
          "letter": "B",
          "text": "To test whether an AI system is capable of thinking like a human being."
        },
        {
          "letter": "C",
          "text": "To test whether an AI system is trustworthy."
        },
        {
          "letter": "D",
          "text": "To test whether an AI system is availability."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "[CertNexus CEET Exam Key](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l-1/20647078/).\nLưu ý: Theo đề chuẩn [CertNexus CEET Exam Key](https://www.docsity.com/en/docs/ite-exam-actual-exam-with-correct-actual-questions-and-correctly-well-defined-answers-l-1/20647078/), đáp án được chấm đúng là **B** — đánh giá khả năng biểu hiện trí tuệ/tư duy tương đương con người của máy tính, do Alan Turing đề xuất năm 1950."
    },
    {
      "id": 386,
      "orig_num": 386,
      "chapter": 1,
      "question": "Predictive loops in marketplace models like dating apps are especially susceptible to bias due to",
      "options": [
        {
          "letter": "A",
          "text": "fairness quotients"
        },
        {
          "letter": "B",
          "text": "marketplace forces"
        },
        {
          "letter": "C",
          "text": "engagement levels"
        },
        {
          "letter": "D",
          "text": "short feedback cycles"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Các nền tảng thị trường như ứng dụng hẹn hò có chu kỳ phản hồi cực ngắn (*short feedback cycles*), khiến thiên lệch được khuếch đại rất nhanh qua các vòng lặp dự đoán — [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 387,
      "orig_num": 387,
      "chapter": 1,
      "question": "Why are anonymization and pseudonymization insufficient protection measures against breaches of data privacy and security?",
      "options": [
        {
          "letter": "A",
          "text": "They only work in scenarios with particular kinds of personal information."
        },
        {
          "letter": "B",
          "text": "They destroy the usefulness of the data."
        },
        {
          "letter": "C",
          "text": "They don't integrate well into data science and machine learning workflows."
        },
        {
          "letter": "D",
          "text": "They can be broken by combining this data with other publicly available data."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ẩn danh hóa và giả danh hóa đơn thuần có thể bị phá vỡ thông qua tấn công liên kết khi kết hợp với dữ liệu công khai khác — [*The Ethical Algorithm* (Kearns & Roth)](https://global.oup.com/academic/product/the-ethical-algorithm-9780190948207)."
    },
    {
      "id": 388,
      "orig_num": 388,
      "chapter": 1,
      "question": "The Children's Online Privacy Protection Act (COPPA) safeguards the privacy of which age group's personal information?",
      "options": [
        {
          "letter": "A",
          "text": "Anyone under 18 years old"
        },
        {
          "letter": "B",
          "text": "Anyone under 13 years old"
        },
        {
          "letter": "C",
          "text": "Anyone between 5 and 13 years old"
        },
        {
          "letter": "D",
          "text": "Anyone between 13 and 18 years old"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Đạo luật COPPA của Hoa Kỳ bảo vệ quyền riêng tư trực tuyến của trẻ em **dưới 13 tuổi** (*under 13 years of age*) — [Federal Trade Commission (FTC) — COPPA Rule](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa)."
    },
    {
      "id": 389,
      "orig_num": 389,
      "chapter": 1,
      "question": "Which of the following is an ethical benefit of incorporating fair competition considerations in a data-driven technology ecosystem?",
      "options": [
        {
          "letter": "A",
          "text": "Encouraging product or service differentiation"
        },
        {
          "letter": "B",
          "text": "Accelerating investments in research and development"
        },
        {
          "letter": "C",
          "text": "Consolidating products and services under a single organization"
        },
        {
          "letter": "D",
          "text": "Lowering product and service costs for the users"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Cạnh tranh công bằng khuyến khích sự khác biệt hóa và đổi mới sản phẩm/dịch vụ (*product or service differentiation*) thay vì độc quyền tập trung — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 390,
      "orig_num": 390,
      "chapter": 1,
      "question": "The Strava dataset example illustrates that while differential privacy can protect individuals, it can still harm ______",
      "options": [
        {
          "letter": "A",
          "text": "Researchers"
        },
        {
          "letter": "B",
          "text": "those outside the dataset"
        },
        {
          "letter": "C",
          "text": "certain individuals"
        },
        {
          "letter": "D",
          "text": "groups"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Bản đồ nhiệt Strava (2018) tuy không lộ danh tính cá nhân cụ thể nhưng lại làm lộ vị trí các căn cứ quân sự mật của quân đội Mỹ ở Afghanistan/Syria — chứng minh quyền riêng tư vi sai cá nhân vẫn có thể gây hại cho cả một tập thể/nhóm (*groups*) — [University of Washington CSE 163 — Data & Privacy](https://courses.cs.washington.edu/courses/cse163/26su/lesson8-3/)."
    },
    {
      "id": 391,
      "orig_num": 391,
      "chapter": 1,
      "question": "______ algorithms are a challenge to explainable AI, as their complexity makes it difficult to weigh attribute importance",
      "options": [
        {
          "letter": "A",
          "text": "ethical"
        },
        {
          "letter": "B",
          "text": "deep learning"
        },
        {
          "letter": "C",
          "text": "explainable"
        },
        {
          "letter": "D",
          "text": "malicious"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Các thuật toán học sâu (*deep learning*) với hàng triệu tham số phi tuyến là thách thức lớn nhất đối với Explainable AI vì rất khó xác định trọng số từng thuộc tính — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 392,
      "orig_num": 392,
      "chapter": 1,
      "question": "Which of the following are likely to be found within a penetration test rules of engagement (ROE)? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "What systems may be targeted"
        },
        {
          "letter": "B",
          "text": "How long CCTV camera recordings should be maintained"
        },
        {
          "letter": "C",
          "text": "The appropriate length and complexity of employee passwords"
        },
        {
          "letter": "D",
          "text": "What methods of attack are legitimate"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Quy tắc giao chiến (*Rules of Engagement — ROE*) của kiểm thử xâm nhập quy định rõ phạm vi hệ thống được phép nhắm mục tiêu và các phương pháp tấn công hợp lệ — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 393,
      "orig_num": 393,
      "chapter": 1,
      "question": "An attacker fools an AI-based anti-spam system into thinking the attacker's email messages are benign. This enables the attacker's emails to reach their destination(s) without being blocked. What type of adversarial machine learning is this?",
      "options": [
        {
          "letter": "A",
          "text": "Spoofing"
        },
        {
          "letter": "B",
          "text": "Poisoning"
        },
        {
          "letter": "C",
          "text": "Evasion"
        },
        {
          "letter": "D",
          "text": "Reasoning"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Tấn công né tránh (*Evasion attack*) chỉnh sửa đầu vào tại thời điểm suy luận (inference) để đánh lừa bộ phân loại (như bộ lọc thư rác) bỏ qua nội dung độc hại — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 394,
      "orig_num": 394,
      "chapter": 1,
      "question": "Which of the following are prerequisites for high-level digital security and trust mechanisms? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Authorization"
        },
        {
          "letter": "B",
          "text": "Authentication"
        },
        {
          "letter": "C",
          "text": "Kindness"
        },
        {
          "letter": "D",
          "text": "Reputation"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Xác thực (*Authentication* — xác minh danh tính) và Phân quyền (*Authorization* — kiểm soát quyền truy cập) là hai điều kiện tiên quyết của bảo mật số và cơ chế tin cậy — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 395,
      "orig_num": 395,
      "chapter": 1,
      "question": "Which of the following is a formative ethics theory that states that maximizing happiness is the primary standard for determining what is right or wrong?",
      "options": [
        {
          "letter": "A",
          "text": "Virtue ethics"
        },
        {
          "letter": "B",
          "text": "Categorical imperative"
        },
        {
          "letter": "C",
          "text": "Deontology"
        },
        {
          "letter": "D",
          "text": "Utilitarianism"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Chủ nghĩa vị lợi (*Utilitarianism*) lấy việc tối đa hóa hạnh phúc (*maximizing happiness*) làm tiêu chuẩn trung tâm để phân định đúng–sai — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 396,
      "orig_num": 396,
      "chapter": 1,
      "question": "One way to avoid feedback loops in machine learning is to:",
      "options": [
        {
          "letter": "A",
          "text": "destroy previous training data"
        },
        {
          "letter": "B",
          "text": "scrub datasets after each decision"
        },
        {
          "letter": "C",
          "text": "investigate exclusion bias"
        },
        {
          "letter": "D",
          "text": "label outputs to prevent re-training bias"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Gắn nhãn rõ các đầu ra do mô hình sinh ra (*label outputs*) giúp tránh việc vô tình đưa chúng quay lại huấn luyện mô hình gây vòng lặp thiên lệch — [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 397,
      "orig_num": 397,
      "chapter": 1,
      "question": "Why are groups like race and religion considered protected classes?",
      "options": [
        {
          "letter": "A",
          "text": "People use these groups as the basis for their identities."
        },
        {
          "letter": "B",
          "text": "These groups can be used to personally identify someone."
        },
        {
          "letter": "C",
          "text": "Organizations are legally not allowed to collect information about these groups."
        },
        {
          "letter": "D",
          "text": "These groups have been used as the basis for wholesale discrimination."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Chủng tộc, tôn giáo, giới tính... được xếp vào nhóm được bảo vệ (*protected classes*) vì trong lịch sử chúng từng bị dùng làm căn cứ cho sự phân biệt đối xử diện rộng — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 398,
      "orig_num": 398,
      "chapter": 1,
      "question": "Which of the following describes an illusory-correlation bias?",
      "options": [
        {
          "letter": "A",
          "text": "When you incorrectly assume a cause and effect relationship because two variables are correlated."
        },
        {
          "letter": "B",
          "text": "When you incorrectly assume a Correlation because there is an illusory confounding variable."
        },
        {
          "letter": "C",
          "text": "When you correlate variables that do not exist in your data set."
        },
        {
          "letter": "D",
          "text": "When you correlate a variable with a confounding variable."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thiên kiến tương quan ảo (*illusory-correlation bias* trong chương trình [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)) mô tả lỗi ngộ nhận mối quan hệ nhân–quả hoặc liên hệ không có thật giữa hai biến."
    },
    {
      "id": 399,
      "orig_num": 399,
      "chapter": 1,
      "question": "Ethical models are ________",
      "options": [
        {
          "letter": "A",
          "text": "precise, explainable, and private"
        },
        {
          "letter": "B",
          "text": "accurate, methodical, and fair"
        },
        {
          "letter": "C",
          "text": "precise, explainable, and fair"
        },
        {
          "letter": "D",
          "text": "accurate, explainable, and fair"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ba thuộc tính cốt lõi của mô hình đạo đức trong khóa học ITE303c/ITE302c là chính xác (*accurate*), có thể giải thích (*explainable*) và công bằng (*fair*) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/ki-3-ai-ite303c-exam-questions-and-answers-with-verified-solutions-2025/14507077/)."
    },
    {
      "id": 400,
      "orig_num": 400,
      "chapter": 1,
      "question": "One way to counter a potential adversarial algorithm is by",
      "options": [
        {
          "letter": "A",
          "text": "improving model transparency"
        },
        {
          "letter": "B",
          "text": "banning model updates"
        },
        {
          "letter": "C",
          "text": "changing the datasets"
        },
        {
          "letter": "D",
          "text": "limiting precise outputs"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Giới hạn độ chi tiết/chính xác của kết quả đầu ra trả về (*limiting precise outputs*, ví dụ làm tròn xác suất hoặc chỉ trả về nhãn) giúp ngăn kẻ tấn công dò ngược cấu trúc mô hình — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 401,
      "orig_num": 401,
      "chapter": 1,
      "question": "How can AI uphold justice?",
      "options": [
        {
          "letter": "A",
          "text": "The more AI-based products being used in the justice system, the more justice can be upheld."
        },
        {
          "letter": "B",
          "text": "AI systems can be designed from the start to help promote fairness and minimize bias."
        },
        {
          "letter": "C",
          "text": "AI systems can replace human judges, who are often biased."
        },
        {
          "letter": "D",
          "text": "AI can automate many of the clerical tasks involved in the justice system."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "AI chỉ có thể thúc đẩy công lý khi được thiết kế ngay từ đầu để đề cao công bằng và giảm thiểu thiên lệch — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 402,
      "orig_num": 402,
      "chapter": 1,
      "question": "A _____ model is preferred by businesses because they see less competition as a benefit",
      "options": [
        {
          "letter": "A",
          "text": "black box"
        },
        {
          "letter": "B",
          "text": "precise"
        },
        {
          "letter": "C",
          "text": "fair"
        },
        {
          "letter": "D",
          "text": "ethical"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Doanh nghiệp truyền thống thường ưa chuộng mô hình hộp đen (*black box*) vì tính khép kín bảo vệ bí mật thương mại và hạn chế đối thủ cạnh tranh sao chép — [ITE303c Verified Bank](https://www.scribd.com/document/939345621/ITE303C)."
    },
    {
      "id": 403,
      "orig_num": 403,
      "chapter": 1,
      "question": "You plan on streamlining your company's product experience, but you also want to uphold the agency and autonomy of your users. Which of the following actions would uphold these principles? (Select two)",
      "options": [
        {
          "letter": "A",
          "text": "Applying machine intelligence to simulate customer behavior"
        },
        {
          "letter": "B",
          "text": "Respecting the right of the user to choose and customize their experiences"
        },
        {
          "letter": "C",
          "text": "Refraining from guiding users into something they didn't wish for or intend"
        },
        {
          "letter": "D",
          "text": "Enabling government agencies to have a personalized interface with software"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Tôn trọng quyền tự chủ (*agency and autonomy*) của người dùng đòi hỏi cho phép họ lựa chọn/tùy biến trải nghiệm và tránh dùng kỹ thuật dẫn dụ (*dark patterns*) ép họ đi theo hướng ngoài ý muốn — [Montreal Declaration for Responsible AI](https://montrealdeclaration-responsibleai.com/the-declaration/) và [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 404,
      "orig_num": 404,
      "chapter": 1,
      "question": "A _____ is when a model is validated by it's own influence on predictions",
      "options": [
        {
          "letter": "A",
          "text": "self-fulfilling prediction"
        },
        {
          "letter": "B",
          "text": "false prediction set"
        },
        {
          "letter": "C",
          "text": "training set error"
        },
        {
          "letter": "D",
          "text": "dataset scrub"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Dự đoán tự ứng nghiệm (*self-fulfilling prediction*) xảy ra khi chính dự đoán của mô hình tác động lên thực tế (ví dụ điều thêm cảnh sát tới khu vực dự đoán có tội phạm → bắt nhiều hơn) làm cho mô hình tự xác nhận chính nó — [ITE303c Verified Bank](https://www.docsity.com/en/docs/legit-ite303c-latest-version-with-verified-questions-and-answers-complete-coverage-2027/20375172/)."
    },
    {
      "id": 405,
      "orig_num": 405,
      "chapter": 1,
      "question": "Which of the following describes personhood?",
      "options": [
        {
          "letter": "A",
          "text": "Personhood is often used to dictate how something Is treated."
        },
        {
          "letter": "B",
          "text": "Personhood is the legal protection provided to AI systems."
        },
        {
          "letter": "C",
          "text": "Personhood is an individual's right to freedom."
        },
        {
          "letter": "D",
          "text": "Personhood is a concept that applies to narrow AI."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Tư cách nhân vị (*personhood*) trong triết học và đạo đức học là khái niệm dùng để xác định địa vị đạo đức/pháp lý và cách thức một thực thể cần được đối xử — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 406,
      "orig_num": 406,
      "chapter": 1,
      "question": "For a model to make decisions that involve human life, the model needs",
      "options": [
        {
          "letter": "A",
          "text": "programmed reflexive decision making ability"
        },
        {
          "letter": "B",
          "text": "a moral code of reasoning and priorities"
        },
        {
          "letter": "C",
          "text": "enough computing power to make correct predictions 100% of the time"
        },
        {
          "letter": "D",
          "text": "a list of bias tests to run against possible wrong outcomes"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Để đưa ra các quyết định liên quan đến sinh mạng con người (như xe tự lái), mô hình cần một bộ quy tắc suy luận đạo đức và thứ tự ưu tiên rõ ràng (*a moral code of reasoning and priorities*) — [ITE303c Verified Bank](https://www.docsity.com/en/docs/full-ite303c-questions-and-answers/12466720/)."
    },
    {
      "id": 407,
      "orig_num": 407,
      "chapter": 1,
      "question": "Which of the following is often in opposition to moral relativism?",
      "options": [
        {
          "letter": "A",
          "text": "Customs and conventions"
        },
        {
          "letter": "B",
          "text": "Cultural mores"
        },
        {
          "letter": "C",
          "text": "Evidence-based policy"
        },
        {
          "letter": "D",
          "text": "Subjective perspectives"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Chủ nghĩa tương đối đạo đức (*moral relativism*) dựa vào phong tục, chuẩn mực văn hóa và góc nhìn chủ quan (A, B, D), do đó thường đối lập với chính sách dựa trên bằng chứng khách quan (*evidence-based policy*) — [CertNexus CEET](https://certnexus.com/certified-ethical-emerging-technologist-ceet/)."
    },
    {
      "id": 408,
      "orig_num": 408,
      "chapter": 1,
      "question": "Which of the following is a case study that best represents the principle of professional responsibility?",
      "options": [
        {
          "letter": "A",
          "text": "The American Medical Association's definition of AI as augmented intelligence"
        },
        {
          "letter": "B",
          "text": "The Beijing AI Principles' tenets about the use of AI"
        },
        {
          "letter": "C",
          "text": "The Asilomar AI Principles' definition of capability caution"
        },
        {
          "letter": "D",
          "text": "The IEEE Ethically Aligned Design's discussion on classical ethics"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Việc Hiệp hội Y khoa Hoa Kỳ (AMA) định nghĩa AI là *Augmented Intelligence* nhấn mạnh trách nhiệm nghề nghiệp của bác sĩ trong việc giữ vai trò chủ đạo và giám sát y khoa khi ứng dụng AI — [American Medical Association — Augmented Intelligence](https://www.ama-assn.org/practice-management/digital-health/augmented-intelligence-medicine) và [CertNexus CEET Exam Key](https://www.studocu.vn/vn/document/dai-hoc-fpt-ha-noi/ethics-in-it/ite302c-exam-preparation-guide-for-pearson-vue-certification/157748031)."
    }
  ]
};
