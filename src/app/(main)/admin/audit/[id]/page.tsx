'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import {
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/shared/utils';

// Types
type LessonType = 'video' | 'quiz';

interface Question {
  id: number;
  question: string;
  answer: 'O' | 'X';
}

interface Lesson {
  title: string;
  type: LessonType;
  questions?: Question[];
}

interface Chapter {
  title: string;
  lessons: Lesson[];
}

interface CourseData {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  difficulty: string;
  category: string;
  instructor: string;
  chapters: Chapter[];
}

// Mock Data
const COURSE_DATA: CourseData = {
  id: 1,
  title: '리액트 마스터 클래스: 기초부터 심화까지',
  description:
    '프론트엔드 개발자가 되기 위한 리액트의 모든 것을 다룹니다. Hooks, Context API, Redux 등 실무 필수 기술을 마스터하세요.',
  thumbnail:
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
  difficulty: '중급',
  category: 'Web Development',
  instructor: 'frontend_master',
  chapters: [
    {
      title: 'Chapter 1. 리액트 시작하기',
      lessons: [
        { title: '1. 오리엔테이션', type: 'video' },
        { title: '2. 개발 환경 설정', type: 'video' },
      ],
    },
    {
      title: 'Chapter 2. 컴포넌트 이해하기',
      lessons: [
        { title: '1. JSX란 무엇인가?', type: 'video' },
        { title: '2. Props와 State', type: 'video' },
        {
          title: '3. 퀴즈: 컴포넌트 기초',
          type: 'quiz',
          questions: [
            {
              id: 1,
              question:
                'React 컴포넌트는 반드시 하나의 루트 요소를 반환해야 한다.',
              answer: 'O',
            },
            {
              id: 2,
              question: 'Props는 컴포넌트 내부에서 변경 가능하다.',
              answer: 'X',
            },
            {
              id: 3,
              question: 'useState는 클래스 컴포넌트에서 사용할 수 있다.',
              answer: 'X',
            },
            {
              id: 4,
              question: 'useEffect는 기본적으로 매 렌더링 직후에 실행된다.',
              answer: 'O',
            },
            {
              id: 5,
              question: 'Virtual DOM은 실제 DOM보다 항상 빠르다.',
              answer: 'X',
            },
            {
              id: 6,
              question: 'Custom Hook의 이름은 반드시 "use"로 시작해야 한다.',
              answer: 'O',
            },
          ],
        },
      ],
    },
  ],
};

// Flatten lessons for easier navigation
const ALL_LESSONS = COURSE_DATA.chapters.flatMap((chapter) =>
  chapter.lessons.map((lesson) => ({
    ...lesson,
    chapterTitle: chapter.title,
  })),
);

export default function CourseAuditDetailPage() {
  const router = useRouter();
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [selectedReasons, setSelectedReasons] = useState<string[]>([]);

  const currentLesson = ALL_LESSONS[currentLessonIndex];
  const isFirstLesson = currentLessonIndex === 0;
  const isLastLesson = currentLessonIndex === ALL_LESSONS.length - 1;

  const REJECTION_REASONS = [
    '영상 화질/음질 부적합',
    '컨텐츠 내용 부족',
    '저작권 위반 의심',
    '커리큘럼 불일치',
    '부적절한 내용 포함',
  ];

  const handleReasonChange = (reason: string, checked: boolean) => {
    if (checked) {
      setSelectedReasons([...selectedReasons, reason]);
    } else {
      setSelectedReasons(selectedReasons.filter((r) => r !== reason));
    }
  };

  const handleApprove = () => {
    toast.success('강의가 승인되었습니다.');
    router.push('/admin/audit');
  };

  const handleReject = () => {
    // 실제 API 호출 로직이 들어갈 곳
    console.log('Rejected:', {
      reasons: selectedReasons,
      detail: rejectReason,
    });
    toast.error('강의가 반려되었습니다.');
    setIsRejectDialogOpen(false);
    router.push('/admin/audit');
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* 1. Course Info Card */}
      <Card className="overflow-hidden border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
        <div className="flex flex-col md:flex-row gap-6 md:items-center">
          <div className="w-full md:w-1/3 min-w-[300px]">
            <AspectRatio
              ratio={16 / 9}
              className="bg-zinc-100 dark:bg-zinc-800 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800"
            >
              <img
                src={COURSE_DATA.thumbnail}
                alt={COURSE_DATA.title}
                className="object-cover w-full h-full"
              />
            </AspectRatio>
          </div>
          <div className="flex flex-col justify-center flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className="border-primary/50 text-primary"
              >
                {COURSE_DATA.category}
              </Badge>
              <Badge
                variant="secondary"
                className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              >
                {COURSE_DATA.difficulty}
              </Badge>
            </div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
              {COURSE_DATA.title}
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-2">
              {COURSE_DATA.description}
            </p>
            <div className="pt-2 text-sm text-zinc-500 flex items-center gap-2">
              <span>닉네임:</span>
              <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                {COURSE_DATA.instructor}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* 2. Curriculum & Content Viewer */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="space-y-1">
            <h3 className="text-sm font-medium text-primary">
              {currentLesson?.chapterTitle}
            </h3>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
              {currentLesson?.title}
              {currentLesson?.type === 'quiz' ? (
                <Badge variant="outline">QUIZ</Badge>
              ) : (
                <Badge variant="outline">VIDEO</Badge>
              )}
            </h2>
          </div>
          <div className="text-sm font-medium text-zinc-500">
            Lesson {currentLessonIndex + 1} of {ALL_LESSONS.length}
          </div>
        </div>

        {/* Content Viewer */}
        {currentLesson?.type === 'quiz' ? (
          <div className="space-y-6 pt-4">
            {currentLesson.questions?.map((q, idx) => (
              <div
                key={q.id}
                className="flex items-start gap-5 p-6 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm transition-all hover:border-primary/20 hover:shadow-md"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold mt-1">
                  Q{idx + 1}
                </div>
                <div className="flex-1 space-y-4">
                  <p className="font-medium text-lg text-zinc-900 dark:text-zinc-100 leading-snug">
                    {q.question}
                  </p>

                  <div className="flex items-center gap-2">
                    <Badge
                      variant={q.answer === 'O' ? 'default' : 'secondary'}
                      className={cn(
                        'text-base px-6 py-1.5 h-auto',
                        q.answer === 'O'
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                          : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400',
                      )}
                    >
                      {q.answer === 'O' ? '정답: O' : '정답: X'}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-zinc-100/50 dark:bg-zinc-900/50 rounded-lg border-2 border-dashed border-zinc-200 dark:border-zinc-800 overflow-hidden relative">
            <div className="aspect-video relative flex items-center justify-center group hover:border-primary/30 transition-colors">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center mx-auto text-zinc-400 dark:text-zinc-500 group-hover:scale-110 transition-transform duration-300">
                  <PlayCircle className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-zinc-500 dark:text-zinc-400 font-medium text-lg">
                    영상 컨텐츠 영역
                  </p>
                  <p className="text-sm text-zinc-400">
                    Video Player Interface
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between pt-2">
          <Button
            variant="outline"
            onClick={() =>
              setCurrentLessonIndex((prev) => Math.max(0, prev - 1))
            }
            disabled={isFirstLesson}
            className="w-[140px] border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-primary"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            이전 레슨
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              setCurrentLessonIndex((prev) =>
                Math.min(ALL_LESSONS.length - 1, prev + 1),
              )
            }
            disabled={isLastLesson}
            className="w-[140px] border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-primary"
          >
            다음 레슨
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* 3. Final Actions */}
      <div className="flex justify-end gap-3 pt-10 border-t border-zinc-200 dark:border-zinc-800">
        <Dialog open={isRejectDialogOpen} onOpenChange={setIsRejectDialogOpen}>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              size="lg"
              className="w-32 border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive hover:border-destructive"
            >
              반려
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>강의 반려 사유 입력</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  반려 사유 선택
                </Label>
                <div className="space-y-2">
                  {REJECTION_REASONS.map((reason) => (
                    <div key={reason} className="flex items-center space-x-2">
                      <Checkbox
                        id={reason}
                        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        onCheckedChange={(checked) =>
                          handleReasonChange(reason, checked as boolean)
                        }
                      />
                      <Label
                        htmlFor={reason}
                        className="font-normal cursor-pointer text-zinc-600 dark:text-zinc-300"
                      >
                        {reason}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  상세 사유
                </Label>
                <Textarea
                  placeholder="상세한 반려 사유를 입력해주세요. 강사에게 전달됩니다."
                  className="h-32 resize-none focus-visible:ring-primary"
                  maxLength={200}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
                <div className="text-xs text-muted-foreground text-right font-mono">
                  {rejectReason.length} / 200
                </div>
              </div>
            </div>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                variant="ghost"
                onClick={() => setIsRejectDialogOpen(false)}
              >
                취소
              </Button>
              <Button
                variant="destructive"
                onClick={handleReject}
                disabled={selectedReasons.length === 0 && !rejectReason}
              >
                최종 반려
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Button
          size="lg"
          className="w-32 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
          onClick={handleApprove}
        >
          승인
        </Button>
      </div>
    </div>
  );
}
