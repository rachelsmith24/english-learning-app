import type { GrammarTopic, SituationTopic } from './types';

export const situationTopics: SituationTopic[] = [
  {
    id: 'greetings',
    title: '1. Chào hỏi & giao tiếp cơ bản',
    description: 'Các câu nói đơn giản để bắt đầu nói chuyện hằng ngày.',
    lessons: [
      {
        english: 'Hello. How are you?',
        pronunciation: 'He-lô. Hao a diu?',
        meaning: 'Xin chào. Bạn khỏe không?',
        usage: 'Dùng để chào và hỏi thăm người khác lịch sự.'
      },
      {
        english: 'I am fine, thank you.',
        pronunciation: 'Ai am phai-n, then-kiu.',
        meaning: 'Tôi khỏe, cảm ơn bạn.',
        usage: 'Câu trả lời cơ bản khi ai đó hỏi thăm bạn.'
      },
      {
        english: 'Nice to meet you.',
        pronunciation: 'Nai-x tu mít diu.',
        meaning: 'Rất vui được gặp bạn.',
        usage: 'Dùng khi mới gặp ai lần đầu.'
      },
      {
        english: 'What is your name?',
        pronunciation: 'Quát iz do nêm?',
        meaning: 'Tên bạn là gì?',
        usage: 'Dùng để hỏi tên người khác.'
      },
      {
        english: 'My name is Lan.',
        pronunciation: 'Mai nêm iz Len.',
        meaning: 'Tên tôi là Lan.',
        usage: 'Dùng để giới thiệu tên của mình.'
      }
    ]
  },
  {
    id: 'shopping',
    title: '2. Mua sắm',
    description: 'Các câu hỏi ngắn khi mua đồ hoặc hỏi giá.',
    lessons: [
      {
        english: 'How much is this?',
        pronunciation: 'Hao mấch iz đis?',
        meaning: 'Cái này giá bao nhiêu?',
        usage: 'Dùng để hỏi giá một món đồ.'
      },
      {
        english: 'Do you have a bigger size?',
        pronunciation: 'Du diu hav a bi-gờ sai-z?',
        meaning: 'Bạn có cỡ lớn hơn không?',
        usage: 'Dùng khi quần áo hoặc giày đang thử bị chật.'
      },
      {
        english: 'I want to buy this.',
        pronunciation: 'Ai quón tu bai đis.',
        meaning: 'Tôi muốn mua cái này.',
        usage: 'Dùng để nói với nhân viên khi đã chọn xong.'
      },
      {
        english: 'Can I pay by card?',
        pronunciation: 'Ken ai pây bai kađ?',
        meaning: 'Tôi có thể trả bằng thẻ không?',
        usage: 'Dùng để hỏi cách thanh toán.'
      },
      {
        english: 'It is too expensive.',
        pronunciation: 'Ít iz tu ích-xpen-sịv.',
        meaning: 'Nó quá đắt.',
        usage: 'Dùng để nói giá cao hơn bạn mong muốn.'
      }
    ]
  },
  {
    id: 'restaurant',
    title: '3. Ăn uống / nhà hàng',
    description: 'Các câu thường gặp khi gọi món và hỏi trong nhà hàng.',
    lessons: [
      {
        english: 'I would like a table for two.',
        pronunciation: 'Ai guđ lai-k a tây-bồ pho tu.',
        meaning: 'Tôi muốn một bàn cho hai người.',
        usage: 'Dùng khi vào nhà hàng và cần bàn.'
      },
      {
        english: 'Can I see the menu?',
        pronunciation: 'Ken ai xi đờ men-iu?',
        meaning: 'Tôi có thể xem thực đơn không?',
        usage: 'Dùng khi muốn gọi món.'
      },
      {
        english: 'I am vegetarian.',
        pronunciation: 'Ai am ve-jì-te-ri-ần.',
        meaning: 'Tôi ăn chay.',
        usage: 'Dùng để báo món ăn phù hợp với bạn.'
      },
      {
        english: 'Can I have some water, please?',
        pronunciation: 'Ken ai hav sầm quo-tờ, pli-z?',
        meaning: 'Cho tôi xin ít nước được không?',
        usage: 'Dùng để yêu cầu lịch sự.'
      },
      {
        english: 'Can I have the bill, please?',
        pronunciation: 'Ken ai hav đờ bil, pli-z?',
        meaning: 'Cho tôi xin hóa đơn.',
        usage: 'Dùng khi ăn xong và muốn thanh toán.'
      }
    ]
  },
  {
    id: 'directions',
    title: '4. Đi lại / hỏi đường',
    description: 'Các câu cơ bản để hỏi đường hoặc đi phương tiện.',
    lessons: [
      {
        english: 'Where is the bus station?',
        pronunciation: 'Que iz đờ bấs x-tây-sần?',
        meaning: 'Bến xe buýt ở đâu?',
        usage: 'Dùng để hỏi vị trí nơi cần đến.'
      },
      {
        english: 'How can I get there?',
        pronunciation: 'Hao ken ai get đe?',
        meaning: 'Tôi có thể đến đó bằng cách nào?',
        usage: 'Dùng để hỏi cách đi.'
      },
      {
        english: 'Go straight and turn left.',
        pronunciation: 'Gâu x-trây-t en tơn lép.',
        meaning: 'Đi thẳng rồi rẽ trái.',
        usage: 'Câu chỉ đường rất phổ biến.'
      },
      {
        english: 'I need a taxi.',
        pronunciation: 'Ai niđ a tek-xi.',
        meaning: 'Tôi cần một chiếc taxi.',
        usage: 'Dùng khi muốn gọi taxi.'
      },
      {
        english: 'How long does it take?',
        pronunciation: 'Hao long đớz it tây-k?',
        meaning: 'Mất bao lâu?',
        usage: 'Dùng để hỏi thời gian di chuyển.'
      }
    ]
  },
  {
    id: 'hotel',
    title: '5. Khách sạn / du lịch',
    description: 'Câu ngắn để làm thủ tục và hỏi thông tin du lịch.',
    lessons: [
      {
        english: 'I have a reservation.',
        pronunciation: 'Ai hav a re-zờ-vây-sần.',
        meaning: 'Tôi có đặt phòng trước.',
        usage: 'Dùng khi làm thủ tục nhận phòng.'
      },
      {
        english: 'What time is check-out?',
        pronunciation: 'Quát tai-m iz chék ao-t?',
        meaning: 'Mấy giờ trả phòng?',
        usage: 'Dùng để hỏi thời gian check-out.'
      },
      {
        english: 'Is breakfast included?',
        pronunciation: 'Iz b-rék-phất in-clu-địt?',
        meaning: 'Đã bao gồm bữa sáng chưa?',
        usage: 'Dùng để hỏi dịch vụ đi kèm.'
      },
      {
        english: 'Can you help me with my luggage?',
        pronunciation: 'Ken diu heo-p mi quít mai lấ-gịt?',
        meaning: 'Bạn có thể giúp tôi với hành lý không?',
        usage: 'Dùng khi cần hỗ trợ mang đồ.'
      },
      {
        english: 'I want to visit this place.',
        pronunciation: 'Ai quón tu vi-zịt đis p-lây-x.',
        meaning: 'Tôi muốn đi thăm chỗ này.',
        usage: 'Dùng khi hỏi tour hoặc đường đi điểm du lịch.'
      }
    ]
  },
  {
    id: 'office',
    title: '6. Công việc / văn phòng',
    description: 'Một số câu giao tiếp cơ bản nơi làm việc.',
    lessons: [
      {
        english: 'I work in the sales department.',
        pronunciation: 'Ai quớk in đờ sêo-z đi-pát-mần.',
        meaning: 'Tôi làm ở phòng kinh doanh.',
        usage: 'Dùng để giới thiệu công việc hoặc bộ phận.'
      },
      {
        english: 'Can we have a meeting tomorrow?',
        pronunciation: 'Ken wi hav a mi-đing tu-mó-râu?',
        meaning: 'Chúng ta có thể họp vào ngày mai không?',
        usage: 'Dùng để đề nghị sắp lịch họp.'
      },
      {
        english: 'Please send me the file.',
        pronunciation: 'Pli-z xen mi đờ phai-l.',
        meaning: 'Vui lòng gửi cho tôi tệp đó.',
        usage: 'Dùng khi nhờ đồng nghiệp gửi tài liệu.'
      },
      {
        english: 'I do not understand this task.',
        pronunciation: 'Ai đu nọt ân-đờ-xten đis tác.',
        meaning: 'Tôi chưa hiểu việc này.',
        usage: 'Dùng khi cần người khác giải thích thêm.'
      },
      {
        english: 'Let us finish this today.',
        pronunciation: 'Lét ợt phi-nịt đis tờ-đây.',
        meaning: 'Chúng ta hãy hoàn thành việc này hôm nay.',
        usage: 'Dùng để thúc đẩy công việc.'
      }
    ]
  },
  {
    id: 'phone',
    title: '7. Điện thoại / email',
    description: 'Các mẫu câu ngắn cho gọi điện và gửi email.',
    lessons: [
      {
        english: 'May I speak to Mr. Nam?',
        pronunciation: 'Mây ai x-pík tu mis-tờ Nam?',
        meaning: 'Tôi có thể nói chuyện với anh Nam không?',
        usage: 'Dùng khi gọi điện tìm đúng người.'
      },
      {
        english: 'Please call me back.',
        pronunciation: 'Pli-z co-l mi bek.',
        meaning: 'Vui lòng gọi lại cho tôi.',
        usage: 'Dùng khi bạn lỡ cuộc gọi hoặc muốn người kia gọi lại.'
      },
      {
        english: 'I sent you an email.',
        pronunciation: 'Ai xen diu ần i-meo.',
        meaning: 'Tôi đã gửi cho bạn một email.',
        usage: 'Dùng để nhắc người khác kiểm tra thư.'
      },
      {
        english: 'Did you receive my message?',
        pronunciation: 'Địt diu ri-xi-v mai mé-xịch?',
        meaning: 'Bạn đã nhận được tin nhắn của tôi chưa?',
        usage: 'Dùng để kiểm tra người kia đã nhận thông tin chưa.'
      },
      {
        english: 'The connection is bad.',
        pronunciation: 'Đờ cờ-néc-sần iz beđ.',
        meaning: 'Tín hiệu kém quá.',
        usage: 'Dùng khi nghe điện thoại không rõ.'
      }
    ]
  },
  {
    id: 'medical',
    title: '8. Y tế / khẩn cấp',
    description: 'Các câu rất cơ bản khi cần giúp đỡ gấp.',
    lessons: [
      {
        english: 'I need a doctor.',
        pronunciation: 'Ai niđ a đốc-tờ.',
        meaning: 'Tôi cần bác sĩ.',
        usage: 'Dùng khi cần hỗ trợ y tế ngay.'
      },
      {
        english: 'I do not feel well.',
        pronunciation: 'Ai đu nọt phi-o quen.',
        meaning: 'Tôi thấy không khỏe.',
        usage: 'Dùng để nói bạn đang mệt hoặc khó chịu.'
      },
      {
        english: 'Please call the police.',
        pronunciation: 'Pli-z co-l đờ pờ-li-x.',
        meaning: 'Làm ơn gọi cảnh sát.',
        usage: 'Dùng trong tình huống khẩn cấp.'
      },
      {
        english: 'Where is the nearest hospital?',
        pronunciation: 'Que iz đờ nia-rịt hó-xpi-tồ?',
        meaning: 'Bệnh viện gần nhất ở đâu?',
        usage: 'Dùng để hỏi đường đến bệnh viện.'
      },
      {
        english: 'It is an emergency.',
        pronunciation: 'Ít iz ần i-mơ-jần-xi.',
        meaning: 'Đây là tình huống khẩn cấp.',
        usage: 'Dùng để nhấn mạnh cần giúp ngay.'
      }
    ]
  }
];

export const grammarTopics: GrammarTopic[] = [
  {
    id: 'pronouns',
    title: '1. Đại từ nhân xưng',
    explanation: 'Đại từ nhân xưng là từ dùng để chỉ người hoặc vật trong câu. Bạn cần nhớ ai đang làm hành động.',
    formula: ['I = tôi', 'You = bạn / các bạn', 'He/She/It = anh ấy / cô ấy / nó', 'We/They = chúng tôi / họ'],
    examples: [
      { english: 'I am Minh.', vietnamese: 'Tôi là Minh.' },
      { english: 'She is my friend.', vietnamese: 'Cô ấy là bạn của tôi.' },
      { english: 'They live in Hanoi.', vietnamese: 'Họ sống ở Hà Nội.' }
    ],
    commonMistake: 'Người Việt hay nhầm he và she, hoặc dùng you cho một người và nhiều người mà không để ý ngữ cảnh.',
    dailyUse: 'Dùng trong mọi câu giao tiếp hằng ngày, vì gần như câu nào cũng có chủ ngữ.'
  },
  {
    id: 'to-be',
    title: '2. Động từ to be: am, is, are',
    explanation: '"To be" giống như "là / thì / ở" trong tiếng Việt, nhưng phải đổi theo chủ ngữ.',
    formula: ['I am...', 'You/We/They are...', 'He/She/It is...'],
    examples: [
      { english: 'I am a student.', vietnamese: 'Tôi là học sinh.' },
      { english: 'She is happy.', vietnamese: 'Cô ấy vui.' },
      { english: 'They are at home.', vietnamese: 'Họ ở nhà.' }
    ],
    commonMistake: 'Người Việt hay bỏ quên am/is/are, ví dụ sai: "I student".',
    dailyUse: 'Dùng để giới thiệu, mô tả người, trạng thái, nơi chốn.'
  },
  {
    id: 'affirmative',
    title: '3. Câu khẳng định',
    explanation: 'Câu khẳng định là câu nói thông tin bình thường, không phủ định, không hỏi.',
    formula: ['Chủ ngữ + động từ + ...', 'Ví dụ với to be: I am..., He is...'],
    examples: [
      { english: 'I like coffee.', vietnamese: 'Tôi thích cà phê.' },
      { english: 'He works in an office.', vietnamese: 'Anh ấy làm việc ở văn phòng.' }
    ],
    commonMistake: 'Người mới học hay quên thêm động từ vào câu.',
    dailyUse: 'Dùng khi kể, giới thiệu, mô tả điều gì đó trong cuộc sống.'
  },
  {
    id: 'negative',
    title: '4. Câu phủ định',
    explanation: 'Câu phủ định dùng để nói không, chưa, không phải.',
    formula: ['To be: Chủ ngữ + am/is/are + not + ...', 'Động từ thường: Chủ ngữ + do/does not + động từ nguyên mẫu'],
    examples: [
      { english: 'I am not tired.', vietnamese: 'Tôi không mệt.' },
      { english: 'She does not eat meat.', vietnamese: 'Cô ấy không ăn thịt.' }
    ],
    commonMistake: 'Hay thêm "not" sai chỗ, ví dụ sai: "I not am tired".',
    dailyUse: 'Dùng khi từ chối, đính chính, hoặc nói điều gì không đúng.'
  },
  {
    id: 'questions',
    title: '5. Câu nghi vấn',
    explanation: 'Câu nghi vấn là câu hỏi. Tiếng Anh thường phải đảo động từ lên trước.',
    formula: ['To be: Am/Is/Are + chủ ngữ + ...?', 'Động từ thường: Do/Does + chủ ngữ + động từ nguyên mẫu + ...?'],
    examples: [
      { english: 'Are you busy?', vietnamese: 'Bạn có bận không?' },
      { english: 'Do they speak English?', vietnamese: 'Họ có nói tiếng Anh không?' }
    ],
    commonMistake: 'Người Việt hay giữ thứ tự như câu thường, ví dụ sai: "You are busy?"',
    dailyUse: 'Dùng để hỏi thông tin, hỏi thăm, nhờ giúp đỡ.'
  },
  {
    id: 'present-simple',
    title: '6. Thì hiện tại đơn',
    explanation: 'Thì hiện tại đơn dùng cho thói quen, sự thật hiển nhiên, lịch trình lặp lại.',
    formula: ['Chủ ngữ + động từ', 'He/She/It + động từ thêm s/es'],
    examples: [
      { english: 'I go to work every day.', vietnamese: 'Tôi đi làm mỗi ngày.' },
      { english: 'She likes music.', vietnamese: 'Cô ấy thích âm nhạc.' },
      { english: 'The sun rises in the east.', vietnamese: 'Mặt trời mọc ở hướng đông.' }
    ],
    commonMistake: 'Hay quên thêm s/es với he, she, it.',
    dailyUse: 'Dùng để nói thói quen hằng ngày như ăn, ngủ, đi làm, học tập.'
  },
  {
    id: 'present-continuous',
    title: '7. Thì hiện tại tiếp diễn',
    explanation: 'Thì này dùng cho hành động đang diễn ra ngay lúc nói hoặc trong giai đoạn hiện tại.',
    formula: ['Chủ ngữ + am/is/are + V-ing'],
    examples: [
      { english: 'I am studying now.', vietnamese: 'Tôi đang học bây giờ.' },
      { english: 'They are waiting outside.', vietnamese: 'Họ đang đợi ở ngoài.' }
    ],
    commonMistake: 'Nhiều người chỉ dùng động từ thường mà quên am/is/are.',
    dailyUse: 'Dùng để mô tả việc đang xảy ra ngay lúc nói.'
  },
  {
    id: 'past-simple',
    title: '8. Thì quá khứ đơn',
    explanation: 'Thì quá khứ đơn dùng cho việc đã xảy ra và kết thúc trong quá khứ.',
    formula: ['Chủ ngữ + động từ quá khứ', 'Với to be: was / were'],
    examples: [
      { english: 'I visited my parents yesterday.', vietnamese: 'Hôm qua tôi đã thăm bố mẹ.' },
      { english: 'We were late.', vietnamese: 'Chúng tôi đã đến muộn.' }
    ],
    commonMistake: 'Người Việt hay dùng động từ hiện tại thay vì quá khứ.',
    dailyUse: 'Dùng khi kể chuyện hôm qua, tuần trước, năm ngoái.'
  },
  {
    id: 'future-will',
    title: '9. Thì tương lai đơn với will',
    explanation: 'Dùng will khi nói quyết định nhanh, dự đoán, hoặc kế hoạch đơn giản trong tương lai.',
    formula: ['Chủ ngữ + will + động từ nguyên mẫu'],
    examples: [
      { english: 'I will call you tonight.', vietnamese: 'Tối nay tôi sẽ gọi cho bạn.' },
      { english: 'It will be fine.', vietnamese: 'Mọi việc sẽ ổn.' }
    ],
    commonMistake: 'Hay thêm "to" sau will, ví dụ sai: "will to go".',
    dailyUse: 'Dùng khi hứa, hẹn, hoặc nói việc sẽ làm.'
  },
  {
    id: 'singular-plural',
    title: '10. Danh từ số ít / số nhiều',
    explanation: 'Danh từ số ít là một, số nhiều là từ hai trở lên. Thường thêm s/es khi là số nhiều.',
    formula: ['one book', 'two books', 'one bus', 'two buses'],
    examples: [
      { english: 'I have one cat.', vietnamese: 'Tôi có một con mèo.' },
      { english: 'They have two cars.', vietnamese: 'Họ có hai chiếc xe.' }
    ],
    commonMistake: 'Hay quên thêm s ở danh từ số nhiều.',
    dailyUse: 'Dùng khi nói số lượng đồ vật, người, con vật.'
  },
  {
    id: 'articles',
    title: '11. Mạo từ a / an / the',
    explanation: 'A và an dùng cho một vật chưa xác định. The dùng khi người nghe biết bạn đang nói cái nào.',
    formula: ['a + phụ âm đầu', 'an + nguyên âm đầu', 'the + danh từ xác định'],
    examples: [
      { english: 'I see a dog.', vietnamese: 'Tôi thấy một con chó.' },
      { english: 'She eats an apple.', vietnamese: 'Cô ấy ăn một quả táo.' },
      { english: 'The dog is very friendly.', vietnamese: 'Con chó đó rất thân thiện.' }
    ],
    commonMistake: 'Người Việt hay bỏ hết mạo từ vì tiếng Việt không có dạng tương đương rõ ràng.',
    dailyUse: 'Dùng rất nhiều khi nói về đồ vật, người, địa điểm.'
  },
  {
    id: 'adjectives',
    title: '12. Tính từ cơ bản',
    explanation: 'Tính từ dùng để miêu tả người hoặc vật: đẹp, lớn, nhỏ, tốt, xấu...',
    formula: ['To be + tính từ', 'Tính từ + danh từ'],
    examples: [
      { english: 'This bag is heavy.', vietnamese: 'Cái túi này nặng.' },
      { english: 'She has a beautiful voice.', vietnamese: 'Cô ấy có giọng hát đẹp.' }
    ],
    commonMistake: 'Hay đặt tính từ sau danh từ theo kiểu tiếng Việt, ví dụ sai: "car red".',
    dailyUse: 'Dùng khi miêu tả người, đồ vật, cảm xúc.'
  },
  {
    id: 'adverbs',
    title: '13. Trạng từ cơ bản',
    explanation: 'Trạng từ bổ nghĩa cho động từ, cho biết làm như thế nào, khi nào, ở đâu.',
    formula: ['Động từ + trạng từ', 'Sometimes / always / often + động từ'],
    examples: [
      { english: 'He speaks slowly.', vietnamese: 'Anh ấy nói chậm.' },
      { english: 'I often drink tea.', vietnamese: 'Tôi thường uống trà.' }
    ],
    commonMistake: 'Hay nhầm giữa tính từ và trạng từ, ví dụ dùng "slow" thay vì "slowly".',
    dailyUse: 'Dùng để nói tần suất, tốc độ, cách làm việc gì đó.'
  },
  {
    id: 'prepositions',
    title: '14. Giới từ cơ bản',
    explanation: 'Giới từ nối danh từ với phần còn lại của câu, ví dụ chỉ nơi chốn, thời gian, hướng đi.',
    formula: ['in + nơi rộng', 'on + bề mặt / ngày', 'at + điểm cụ thể / giờ', 'to / from / with + mục đích riêng'],
    examples: [
      { english: 'She is in the room.', vietnamese: 'Cô ấy ở trong phòng.' },
      { english: 'The book is on the table.', vietnamese: 'Quyển sách ở trên bàn.' },
      { english: 'I go to work at 8 a.m.', vietnamese: 'Tôi đi làm lúc 8 giờ sáng.' }
    ],
    commonMistake: 'Dễ nhầm in, on, at vì tiếng Việt đều có thể dịch là "ở".',
    dailyUse: 'Dùng khi nói giờ giấc, địa điểm, hướng đi.'
  },
  {
    id: 'possessive',
    title: '15. Sở hữu: my, your, his, her, our, their',
    explanation: 'Các từ này đứng trước danh từ để chỉ cái gì thuộc về ai.',
    formula: ['my book', 'your phone', 'their house'],
    examples: [
      { english: 'This is my bag.', vietnamese: 'Đây là túi của tôi.' },
      { english: 'Her name is Hoa.', vietnamese: 'Tên của cô ấy là Hoa.' }
    ],
    commonMistake: 'Hay nhầm his và her, hoặc dùng me thay cho my.',
    dailyUse: 'Dùng khi nói đồ đạc, gia đình, thông tin cá nhân.'
  },
  {
    id: 'there-is-are',
    title: '16. There is / There are',
    explanation: 'Cấu trúc này dùng để nói có cái gì đó ở đâu.',
    formula: ['There is + danh từ số ít', 'There are + danh từ số nhiều'],
    examples: [
      { english: 'There is a bank near here.', vietnamese: 'Có một ngân hàng gần đây.' },
      { english: 'There are many people outside.', vietnamese: 'Có nhiều người ở bên ngoài.' }
    ],
    commonMistake: 'Hay dùng sai is/are khi không để ý số ít hay số nhiều.',
    dailyUse: 'Dùng khi mô tả nơi chốn, đồ vật xung quanh.'
  },
  {
    id: 'can-cant',
    title: '17. Can / Can’t',
    explanation: 'Can dùng để nói khả năng hoặc xin phép. Can’t là không thể hoặc không được.',
    formula: ['Chủ ngữ + can + động từ nguyên mẫu', 'Chủ ngữ + cannot / can’t + động từ nguyên mẫu'],
    examples: [
      { english: 'I can swim.', vietnamese: 'Tôi có thể bơi.' },
      { english: 'She can’t come today.', vietnamese: 'Hôm nay cô ấy không thể đến.' }
    ],
    commonMistake: 'Hay thêm "to" sau can, ví dụ sai: "can to swim".',
    dailyUse: 'Dùng khi xin phép, nói khả năng, hoặc từ chối việc gì.'
  },
  {
    id: 'like-want-need',
    title: '18. Like / Want / Need',
    explanation: 'Ba động từ rất cơ bản: like là thích, want là muốn, need là cần.',
    formula: ['Chủ ngữ + like/want/need + danh từ', 'Chủ ngữ + want/need + to + động từ'],
    examples: [
      { english: 'I like this song.', vietnamese: 'Tôi thích bài hát này.' },
      { english: 'We want to go home.', vietnamese: 'Chúng tôi muốn về nhà.' },
      { english: 'He needs water.', vietnamese: 'Anh ấy cần nước.' }
    ],
    commonMistake: 'Hay quên thêm "to" trước động từ sau want/need.',
    dailyUse: 'Dùng khi nói sở thích, nhu cầu, mong muốn.'
  },
  {
    id: 'imperatives',
    title: '19. Câu mệnh lệnh đơn giản',
    explanation: 'Câu mệnh lệnh dùng để yêu cầu, nhắc nhở, hướng dẫn. Thường bắt đầu bằng động từ.',
    formula: ['Động từ nguyên mẫu + ...', 'Please + động từ nguyên mẫu + ...'],
    examples: [
      { english: 'Sit down, please.', vietnamese: 'Mời ngồi.' },
      { english: 'Open the door.', vietnamese: 'Mở cửa ra.' }
    ],
    commonMistake: 'Người mới học hay thêm chủ ngữ không cần thiết ở đầu câu.',
    dailyUse: 'Dùng trong hướng dẫn, yêu cầu, biển báo đơn giản.'
  },
  {
    id: 'wh-questions',
    title: '20. Câu hỏi với What, Where, When, Who, Why, How',
    explanation: 'Đây là nhóm từ để hỏi thông tin cụ thể: cái gì, ở đâu, khi nào, ai, tại sao, như thế nào.',
    formula: ['Wh-word + trợ động từ / to be + chủ ngữ + ...?'],
    examples: [
      { english: 'What is your job?', vietnamese: 'Công việc của bạn là gì?' },
      { english: 'Where do you live?', vietnamese: 'Bạn sống ở đâu?' },
      { english: 'How do you go to work?', vietnamese: 'Bạn đi làm bằng cách nào?' }
    ],
    commonMistake: 'Hay dùng đúng từ hỏi nhưng sai trật tự câu ở phía sau.',
    dailyUse: 'Dùng mỗi khi cần hỏi thông tin rõ ràng trong giao tiếp hằng ngày.'
  }
];
