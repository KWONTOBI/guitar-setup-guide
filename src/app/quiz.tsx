import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { glossary, type Term } from '@/content/glossary';
import { load, save } from '@/state/storage';
import { Button } from '@/ui/form';
import { usePalette } from '@/ui/theme';

const N = 10;
const KEY = 'quiz.best.v1';

interface Q {
  answer: Term;
  /** true: 설명을 보고 용어 고르기, false: 용어를 보고 설명 고르기 */
  askTerm: boolean;
  options: Term[];
}

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function makeQuiz(): Q[] {
  return shuffle(glossary)
    .slice(0, N)
    .map((answer, i) => {
      // 같은 묶음의 용어를 오답으로 쓰면 더 헷갈려서 공부가 돼요
      const same = glossary.filter((t) => t.group === answer.group && t.term !== answer.term);
      const others = glossary.filter((t) => t.group !== answer.group);
      const wrong = shuffle([...shuffle(same).slice(0, 2), ...shuffle(others)]).filter((t, k, arr) => arr.indexOf(t) === k).slice(0, 3);
      return { answer, askTerm: i % 2 === 0, options: shuffle([answer, ...wrong]) };
    });
}

/** 용어 퀴즈 */
export default function Quiz() {
  const p = usePalette();
  const [qs, setQs] = useState<Q[]>(makeQuiz);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(load(KEY) ?? 0));
  const done = i >= qs.length;

  const restart = () => {
    setQs(makeQuiz());
    setI(0);
    setPicked(null);
    setScore(0);
  };

  if (done) {
    return (
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={[styles.big, { color: p.text }]}>{`${N}문제 중 ${score}개 맞혔어요`}</Text>
        <Text style={[styles.sub, { color: p.muted }]}>
          {score === N ? '완벽해요! 이제 셋업 가이드의 말이 다 들릴 거예요.' : score >= 7 ? '거의 다 알아요. 틀린 것만 용어 사전에서 다시 보세요.' : '처음엔 낯선 말이 많아요. 용어 사전을 한 번 훑고 다시 풀어 보세요.'}
        </Text>
        <Text style={[styles.sub, { color: p.muted }]}>{`최고 기록 ${best}개`}</Text>
        <Button label="다시 풀기" onPress={restart} />
      </ScrollView>
    );
  }

  const q = qs[i];
  const choose = (t: Term) => {
    if (picked) return;
    setPicked(t.term);
    if (t.term === q.answer.term) {
      const s = score + 1;
      setScore(s);
      if (i === qs.length - 1 && s > best) {
        setBest(s);
        save(KEY, String(s));
      }
    } else if (i === qs.length - 1 && score > best) {
      setBest(score);
      save(KEY, String(score));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={[styles.count, { color: p.muted }]}>{`${i + 1} / ${qs.length} · 맞힌 개수 ${score}`}</Text>
      <View style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
        <Text style={[styles.ask, { color: p.muted }]}>{q.askTerm ? '이 설명에 맞는 용어는?' : '이 용어의 뜻은?'}</Text>
        <Text style={[q.askTerm ? styles.qDesc : styles.qTerm, { color: p.text }]}>{q.askTerm ? q.answer.desc : q.answer.term}</Text>
      </View>
      {q.options.map((o) => {
        const right = o.term === q.answer.term;
        const mine = picked === o.term;
        const bg = picked ? (right ? p.tipBg : mine ? p.cautionBg : p.card) : p.card;
        const bd = picked ? (right ? p.tipText : mine ? p.cautionText : p.border) : p.border;
        return (
          <Pressable key={o.term} onPress={() => choose(o)} style={[styles.opt, { backgroundColor: bg, borderColor: bd }]} accessibilityRole="button">
            <Text style={{ color: p.text, fontSize: q.askTerm ? 17 : 15, fontWeight: q.askTerm ? '700' : '400', lineHeight: 22 }}>
              {q.askTerm ? o.term : o.desc}
            </Text>
          </Pressable>
        );
      })}
      {picked ? (
        <>
          <Text style={{ color: picked === q.answer.term ? p.tipText : p.cautionText, fontWeight: '800', fontSize: 16 }}>
            {picked === q.answer.term ? '정답이에요!' : `정답은 "${q.answer.term}"이에요.`}
          </Text>
          <Button label={i === qs.length - 1 ? '결과 보기' : '다음 문제'} onPress={() => { setI(i + 1); setPicked(null); }} />
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
  count: { fontSize: 13, fontWeight: '600' },
  card: { borderWidth: 1, borderRadius: 16, padding: 18, gap: 8 },
  ask: { fontSize: 13, fontWeight: '700' },
  qTerm: { fontSize: 26, fontWeight: '800' },
  qDesc: { fontSize: 17, lineHeight: 25 },
  opt: { borderWidth: 1.5, borderRadius: 14, padding: 14 },
  big: { fontSize: 24, fontWeight: '800', marginTop: 24 },
  sub: { fontSize: 15, lineHeight: 22 },
});
