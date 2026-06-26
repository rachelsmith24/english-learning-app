import { useEffect, useMemo, useState } from 'react';
import { SpeakButton } from './components/SpeakButton';
import { TopBar } from './components/TopBar';
import { grammarTopics, situationTopics } from './data';
import type { GrammarTopic, SituationTopic } from './types';

type Screen =
  | { name: 'home' }
  | { name: 'situations' }
  | { name: 'grammar' }
  | { name: 'situation-detail'; topic: SituationTopic }
  | { name: 'grammar-detail'; topic: GrammarTopic };

function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [speechSupported, setSpeechSupported] = useState(true);

  useEffect(() => {
    setSpeechSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
  }, []);

  const screenMeta = useMemo(() => {
    switch (screen.name) {
      case 'situations':
        return {
          title: 'Học theo tình huống',
          subtitle: 'Chọn một chủ đề quen thuộc để học nhanh các câu hay dùng.'
        };
      case 'grammar':
        return {
          title: 'Ngữ pháp cơ bản',
          subtitle: 'Giải thích ngắn gọn, dễ hiểu, ưu tiên cho người mới bắt đầu.'
        };
      case 'situation-detail':
        return {
          title: screen.topic.title,
          subtitle: screen.topic.description
        };
      case 'grammar-detail':
        return {
          title: screen.topic.title,
          subtitle: 'Đọc chậm từng phần để nắm ý chính trước, ví dụ sau.'
        };
      case 'home':
      default:
        return {
          title: 'Tiếng Anh Cơ Bản',
          subtitle: 'Ứng dụng học đơn giản cho người Việt mới bắt đầu, dễ dùng trên điện thoại.'
        };
    }
  }, [screen]);

  const goBack = () => {
    if (screen.name === 'situation-detail') {
      setScreen({ name: 'situations' });
      return;
    }

    if (screen.name === 'grammar-detail') {
      setScreen({ name: 'grammar' });
      return;
    }

    setScreen({ name: 'home' });
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) {
      setSpeechSupported(false);
      globalThis.alert('Trình duyệt của bạn chưa hỗ trợ đọc phát âm.');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice =
      voices.find((voice) => voice.lang.toLowerCase().startsWith('en-us')) ??
      voices.find((voice) => voice.lang.toLowerCase().startsWith('en'));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <main className="app-shell">
      <div className="app-frame">
        <TopBar
          title={screenMeta.title}
          subtitle={screenMeta.subtitle}
          canGoBack={screen.name !== 'home'}
          onBack={goBack}
        />

        {!speechSupported ? (
          <div className="notice-banner">Trình duyệt của bạn chưa hỗ trợ đọc phát âm.</div>
        ) : null}

        {screen.name === 'home' ? (
          <section className="stack">
            <button className="menu-card" onClick={() => setScreen({ name: 'situations' })} type="button">
              <span className="menu-number">1</span>
              <div>
                <h2>Học theo tình huống</h2>
                <p>Chào hỏi, mua sắm, nhà hàng, hỏi đường, du lịch, công việc và nhiều hơn nữa.</p>
              </div>
            </button>

            <button className="menu-card" onClick={() => setScreen({ name: 'grammar' })} type="button">
              <span className="menu-number">2</span>
              <div>
                <h2>Ngữ pháp cơ bản</h2>
                <p>20 chủ điểm ngắn gọn, có công thức, ví dụ và lỗi thường gặp của người Việt.</p>
              </div>
            </button>
          </section>
        ) : null}

        {screen.name === 'situations' ? (
          <section className="stack">
            {situationTopics.map((topic) => (
              <button
                key={topic.id}
                className="topic-card"
                onClick={() => setScreen({ name: 'situation-detail', topic })}
                type="button"
              >
                <h2>{topic.title}</h2>
                <p>{topic.description}</p>
              </button>
            ))}
          </section>
        ) : null}

        {screen.name === 'grammar' ? (
          <section className="stack">
            {grammarTopics.map((topic) => (
              <button
                key={topic.id}
                className="topic-card"
                onClick={() => setScreen({ name: 'grammar-detail', topic })}
                type="button"
              >
                <h2>{topic.title}</h2>
                <p>{topic.explanation}</p>
              </button>
            ))}
          </section>
        ) : null}

        {screen.name === 'situation-detail' ? (
          <section className="stack">
            {screen.topic.lessons.map((lesson, index) => (
              <article className="content-card" key={`${screen.topic.id}-${index}`}>
                <div className="card-row">
                  <div>
                    <p className="label">Câu tiếng Anh</p>
                    <h2 className="english-line">{lesson.english}</h2>
                  </div>
                  <SpeakButton text={lesson.english} onSpeak={speakText} />
                </div>
                <p>
                  <span className="label">Cách đọc:</span> {lesson.pronunciation}
                </p>
                <p>
                  <span className="label">Nghĩa:</span> {lesson.meaning}
                </p>
                <p>
                  <span className="label">Cách dùng:</span> {lesson.usage}
                </p>
              </article>
            ))}
          </section>
        ) : null}

        {screen.name === 'grammar-detail' ? (
          <section className="stack">
            <article className="content-card">
              <p className="label">Giải thích</p>
              <p>{screen.topic.explanation}</p>
            </article>

            <article className="content-card">
              <p className="label">Công thức đơn giản</p>
              <ul className="formula-list">
                {screen.topic.formula.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>

            <article className="content-card">
              <p className="label">Ví dụ</p>
              <div className="examples">
                {screen.topic.examples.map((example) => (
                  <div className="example-item" key={example.english}>
                    <p className="english-line">{example.english}</p>
                    <p>{example.vietnamese}</p>
                  </div>
                ))}
              </div>
            </article>

            {screen.topic.commonMistake ? (
              <article className="content-card warning-card">
                <p className="label">Lỗi thường gặp</p>
                <p>{screen.topic.commonMistake}</p>
              </article>
            ) : null}

            <article className="content-card">
              <p className="label">Cách dùng trong đời sống</p>
              <p>{screen.topic.dailyUse}</p>
            </article>
          </section>
        ) : null}
      </div>
    </main>
  );
}

export default App;
