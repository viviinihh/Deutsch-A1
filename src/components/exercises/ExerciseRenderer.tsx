import type { Exercise } from '../../engine/types';
import { Arrange, Matching } from './ArrangeMatch';
import { MultipleChoice, SentenceCompletion } from './ChoiceExercises';
import type { ExProps } from './common';
import { Listening, Reading, Speaking, Writing } from './SkillExercises';
import { FillBlank, Translate } from './TypedExercises';

export const KIND_LABEL: Record<Exercise['kind'], { icon: string; label: string }> = {
  mc: { icon: '🔘', label: 'Pilihan ganda' },
  complete: { icon: '🧩', label: 'Lengkapi kalimat' },
  fill: { icon: '✏️', label: 'Isi bagian kosong' },
  arrange: { icon: '🔀', label: 'Susun kata' },
  match: { icon: '🔗', label: 'Cocokkan kata' },
  translate: { icon: '🌐', label: 'Terjemahkan' },
  listen: { icon: '🎧', label: 'Mendengarkan' },
  reading: { icon: '📖', label: 'Membaca' },
  speak: { icon: '🎤', label: 'Berbicara' },
  write: { icon: '📝', label: 'Menulis' },
};

export function ExerciseRenderer(props: ExProps<Exercise>) {
  const { ex } = props;
  switch (ex.kind) {
    case 'mc':
      return <MultipleChoice {...props} ex={ex} />;
    case 'complete':
      return <SentenceCompletion {...props} ex={ex} />;
    case 'fill':
      return <FillBlank {...props} ex={ex} />;
    case 'arrange':
      return <Arrange {...props} ex={ex} />;
    case 'match':
      return <Matching {...props} ex={ex} />;
    case 'translate':
      return <Translate {...props} ex={ex} />;
    case 'listen':
      return <Listening {...props} ex={ex} />;
    case 'reading':
      return <Reading {...props} ex={ex} />;
    case 'speak':
      return <Speaking {...props} ex={ex} />;
    case 'write':
      return <Writing {...props} ex={ex} />;
  }
}
