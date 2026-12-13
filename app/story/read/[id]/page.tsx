"use client";
import ChapterLikeButton from "../../../components/ChapterLikeButton";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
  orderBy,
  setDoc,
  serverTimestamp,
  updateDoc,
  increment,
} from "firebase/firestore";

import { db } from "../../../../lib/firebase";
import { useAuth } from "../../../../context/AuthContext";
import ChapterComments from "../../../components/ChapterComments";

interface Chapter {
  id: string;
  storyId: string;
  title: string;
  content: string;
  chapterNumber: number;
  views?: number;
}
export default function ReadChapterPage() {
  const params = useParams();
  const id = params.id as string;
  const { user, loading: authLoading } = useAuth();
  const [fontSize, setFontSize] = useState(20);
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [allChapters, setAllChapters] = useState<Chapter[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showChapters, setShowChapters] = useState(false);
  useEffect(() => {
    const savedFont = localStorage.getItem("readerFont");

if (savedFont) {
  setFontSize(Number(savedFont));
}
    async function loadChapter() {
      if (!id) return;

      try {
        const chapterRef = doc(db, "chapters", id);
        const chapterSnap = await getDoc(chapterRef);

        if (!chapterSnap.exists()) {
  console.log("Chapter not found:", id);
  return;
}
        const currentChapter = {
          id: chapterSnap.id,
          ...(chapterSnap.data() as Omit<Chapter, "id">),
        } as Chapter;
        console.log("Current Chapter:", currentChapter);
console.log("Story ID:", currentChapter.storyId);
        setChapter(currentChapter);
        await updateDoc(chapterRef, {
  views: increment(1),
});

        const q = query(
          collection(db, "chapters"),
          where("storyId", "==", currentChapter.storyId),
          orderBy("chapterNumber", "asc")
        );

        const snapshot = await getDocs(q);
        console.log("Chapters found:", snapshot.size);

snapshot.docs.forEach((doc) => {
  console.log(doc.id, doc.data());
});

        const chapters = snapshot.docs.map((chapterDoc) => ({
          id: chapterDoc.id,
          ...(chapterDoc.data() as Omit<Chapter, "id">),
        })) as Chapter[];

        setAllChapters(chapters);

        const index = chapters.findIndex(
          (c) => c.id === currentChapter.id
        );

        setCurrentIndex(index);

      } catch (error) {
        console.error(error);
      }
    }
    

    loadChapter();
  }, [id]);

  useEffect(() => {
    if (authLoading || !user || !chapter) return;

    setDoc(
      doc(db, "readingProgress", user.uid),
      {
        userId: user.uid,
        storyId: chapter.storyId,
        chapterId: chapter.id,
        lastReadAt: serverTimestamp(),
      },
      { merge: true }
    ).catch((error) => console.error("Failed to save reading progress:", error));
  }, [authLoading, user, chapter]);
    function increaseFont() {
  const newSize = Math.min(fontSize + 2, 40);

  setFontSize(newSize);

  localStorage.setItem("readerFont", String(newSize));
}

function decreaseFont() {
  const newSize = Math.max(fontSize - 2, 14);

  setFontSize(newSize);

  localStorage.setItem("readerFont", String(newSize));
}

  if (!chapter) {
    return (
      <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        Loading...
      </main>
    );
  }


  return (
    <main className="min-h-screen bg-gray-950 text-white">

      <div className="max-w-4xl mx-auto p-8">

        <div className="flex justify-between items-start">

  <div>
    <h1 className="text-4xl font-bold">
      {chapter.title}
    </h1>

    <p className="text-gray-400 mt-2">
      Chapter {currentIndex + 1} of {allChapters.length}
    </p>
  </div>

  <button
    onClick={() => setShowChapters(true)}
    className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700"
  >
    <Menu size={24} />
  </button>

</div>
        <p className="text-gray-500 mt-1">
  👁 {chapter.views || 0} Views
</p>
<div className="flex justify-between items-start">
  ...
</div>

<p className="text-gray-500 mt-1">
  👁 {chapter.views || 0} Views
</p>

{/* Font Controls */}
<div className="flex gap-3 mt-6">

  <button
    onClick={decreaseFont}
    className="bg-gray-800 px-4 py-2 rounded hover:bg-gray-700"
  >
    A-
  </button>

  <button
    onClick={increaseFont}
    className="bg-gray-800 px-4 py-2 rounded hover:bg-gray-700"
  >
    A+
  </button>

</div>

<div
  className="mt-10 whitespace-pre-wrap leading-10 text-gray-300"
  style={{ fontSize: `${fontSize}px` }}
>
  {chapter.content}
</div>

{/* Chapter Stats */}
<div className="mt-10 flex justify-center gap-8 border-y border-gray-800 py-5">

  <ChapterLikeButton
    chapterId={chapter.id}
    storyId={chapter.storyId}
  />

  <div className="flex items-center gap-2 text-gray-400">
    👁 <span>{chapter.views || 0} Views</span>
  </div>

  <div className="flex items-center gap-2 text-blue-400">
    💬 Comments
  </div>

</div>

{/* Previous / Next Navigation */}
<div className="flex justify-between mt-16">

          {currentIndex > 0 ? (
            <Link
              href={`/story/read/${allChapters[currentIndex - 1].id}`}
              className="bg-gray-800 px-6 py-3 rounded hover:bg-gray-700"
            >
              ⬅ Previous
            </Link>
          ) : (
            <div />
          )}


          {currentIndex < allChapters.length - 1 ? (

            <Link
              href={`/story/read/${allChapters[currentIndex + 1].id}`}
              className="bg-purple-600 px-6 py-3 rounded hover:bg-purple-700"
            >
              Next ➡
            </Link>

          ) : (
            <div />
          )}

        </div>


        {/* Chapter Comments */}
        <ChapterComments
          chapterId={chapter.id}
          storyId={chapter.storyId}
        />


      </div>
      {showChapters && (
  <div className="fixed inset-0 z-50">

    <div
      className="absolute inset-0 bg-black/60"
      onClick={() => setShowChapters(false)}
    />

    <div className="absolute right-0 top-0 h-full w-80 bg-gray-900 p-6 overflow-y-auto">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Chapters
        </h2>

        <button
          onClick={() => setShowChapters(false)}
        >
          <X size={24} />
        </button>

      </div>

      {allChapters.map((c, index) => (

        <Link
          key={c.id}
          href={`/story/read/${c.id}`}
          onClick={() => setShowChapters(false)}
          className={`block rounded-lg p-4 mb-3 transition ${
            c.id === chapter.id
              ? "bg-purple-700"
              : "bg-gray-800 hover:bg-gray-700"
          }`}
        >

          <p className="font-semibold">
            Chapter {index + 1}
          </p>

          <p className="text-gray-300 text-sm">
            {c.title}
          </p>

        </Link>

      ))}

    </div>

  </div>
)}

    </main>
  );
}