'use client';

import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { ImageIcon, Calendar, Clock, ArrowRight } from 'lucide-react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

// 임시 더미 데이터
const PENDING_COURSES = [
  {
    id: 1,
    title: '리액트 마스터 클래스: 기초부터 심화까지',
    description: '실무에서 즉시 사용할 수 있는 리액트 노하우 대방출',
    category: 'Development',
    instructor: 'frontend_master',
    instructorAvatar: 'https://github.com/shadcn.png',
    thumbnail: null,
    submittedAt: '2024-01-08-12:30',
    duration: '12시간 30분',
  },
  {
    id: 2,
    title: '실전! Next.js 14로 만드는 블로그',
    description: 'App Router부터 배포까지 한 번에 끝내는 풀스택',
    category: 'Web',
    instructor: 'nextjs_guru',
    instructorAvatar: null,
    thumbnail:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
    submittedAt: '2024-01-07-11:45',
    duration: '8시간',
  },
  {
    id: 3,
    title: '타입스크립트 디자인 패턴 완벽 가이드',
    description: '안정적인 서비스를 위한 타입 설계 전략',
    category: 'Programming',
    instructor: 'ts_wizard',
    instructorAvatar: null,
    thumbnail: null,
    submittedAt: '2024-01-06-10:15',
    duration: '6시간 15분',
  },
  {
    id: 4,
    title: '모던 자바스크립트 딥다이브',
    description: '기본기부터 탄탄하게 다지는 JS 핵심',
    category: 'Language',
    instructor: 'js_ninja',
    instructorAvatar:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&auto=format&fit=crop&q=60',
    thumbnail:
      'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&auto=format&fit=crop&q=60',
    submittedAt: '2024-01-05-09:20',
    duration: '20시간',
  },
];

export default function CourseAuditPage() {
  return (
    <div className="space-y-6 w-full mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          강의 검토
        </h1>
      </div>

      <Card className="dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm gap-0">
        <CardHeader className="border-b border-zinc-200 dark:border-zinc-800/50 p-0 gap-0">
          <div className="flex items-center justify-between">
            <div className="px-6 m-0">
              <CardTitle className="text-lg font-semibold flex items-center gap-2 ">
                대기 중인 목록
                <Badge
                  variant="secondary"
                  className="bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  {PENDING_COURSES.length}
                </Badge>
              </CardTitle>
              <CardDescription>검토 요청 순서대로 표시됩니다.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-zinc-50/50 dark:bg-zinc-900/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="py-4 pl-6 uppercase text-xs font-semibold text-zinc-500">
                  썸네일
                </TableHead>
                <TableHead className="py-4 uppercase text-xs font-semibold text-zinc-500">
                  제목
                </TableHead>
                <TableHead className="py-4 uppercase text-xs font-semibold text-zinc-500">
                  닉네임
                </TableHead>
                <TableHead className="py-4 uppercase text-xs font-semibold text-zinc-500">
                  신청일
                </TableHead>
                <TableHead className="py-4  pr-6 uppercase text-xs font-semibold text-zinc-500">
                  검토
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PENDING_COURSES.map((course) => {
                const [year, month, day, timeStr] =
                  course.submittedAt.split('-');
                const [hour, minute] = timeStr.split(':');

                return (
                  <TableRow
                    key={course.id}
                    className="group hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                  >
                    <TableCell className="pl-6 py-4">
                      <div className="w-[120px] shrink-0 rounded-md overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-sm">
                        <AspectRatio ratio={16 / 9}>
                          {course.thumbnail ? (
                            <img
                              src={course.thumbnail}
                              alt={course.title}
                              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="flex items-center justify-center w-full h-full text-zinc-400 bg-zinc-100 dark:bg-zinc-800">
                              <ImageIcon className="w-5 h-5" />
                            </div>
                          )}
                        </AspectRatio>
                      </div>
                    </TableCell>
                    <TableCell>{course.title}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            {course.instructor}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex flex-col justify-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>
                              {year}-{month}-{day}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>
                              {hour}:{minute}
                            </span>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="pr-6">
                      <Link href={`/admin/audit/${course.id}`}>
                        <Button
                          size="sm"
                          className="bg-zinc-900 dark:bg-primary text-white dark:text-zinc-900 hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all shadow-sm"
                        >
                          검토
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="py-6 border-t border-zinc-200 dark:border-zinc-700 pb-0">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </CardFooter>
      </Card>
    </div>
  );
}
