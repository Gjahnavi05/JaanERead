"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
  addDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../../lib/firebase";
import { useAuth } from "../../../context/AuthContext";


interface Story {
  title: string;
  description: string;
  authorId: string;
  authorName: string;
  genre: string;
  premium: boolean;
}


interface Chapter {
  id: string;
  title: string;
  chapterNumber?: number;
}


export default function StoryPage() {

  const { id } = useParams();


  const { user, loading: authLoading } = useAuth();
  const [story, setStory] = useState<Story | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);

  const [bookmarked, setBookmarked] = useState(false);
  const [bookmarkId, setBookmarkId] = useState("");



  useEffect(() => {

    async function loadStory() {

      if (!id || authLoading) return;


      try {

        // Load Story

        const storyRef = doc(
          db,
          "stories",
          id as string
        );


        const storySnap = await getDoc(storyRef);



        if (!storySnap.exists()) return;



        setStory(
          storySnap.data() as Story
        );



        // Load Chapters

        const chapterQuery = query(

          collection(db, "chapters"),

          where(
            "storyId",
            "==",
            id
          )

        );



        const chapterSnap = await getDocs(
          chapterQuery
        );



        const chapterData = chapterSnap.docs.map(
          (chapterDoc) => ({

            id: chapterDoc.id,

            ...(chapterDoc.data() as Omit<
              Chapter,
              "id"
            >)

          })

        );



        setChapters(chapterData);



        // Check Bookmark

        if(user){

          const bookmarkQuery = query(

            collection(db,"bookmarks"),

            where(
              "userId",
              "==",
              user.uid
            ),

            where(
              "storyId",
              "==",
              id
            )

          );



          const bookmarkSnap = await getDocs(
            bookmarkQuery
          );



          if(!bookmarkSnap.empty){

            setBookmarked(true);

            setBookmarkId(
              bookmarkSnap.docs[0].id
            );

          }

        }



      } catch(error){

        console.error(
          "Error loading story:",
          error
        );

      }

    }



    loadStory();


  },[id, user, authLoading]);





  async function toggleBookmark(){

    if(authLoading || !user){

      alert("Please login first.");

      return;

    }



    try{


      if(bookmarked){


        await deleteDoc(

          doc(
            db,
            "bookmarks",
            bookmarkId
          )

        );



        setBookmarked(false);

        setBookmarkId("");



      }

      else{


        const ref = await addDoc(

          collection(
            db,
            "bookmarks"
          ),

          {

            userId:user.uid,

            storyId:id,

            createdAt:
              serverTimestamp()

          }

        );



        setBookmarkId(ref.id);

        setBookmarked(true);


      }



    }

    catch(error){

      console.error(error);

      alert(
        "Something went wrong"
      );

    }

  }





  if(!story){

    return (

      <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">

        Loading...

      </main>

    );

  }





  return (

    <main className="min-h-screen bg-gray-950 text-white">


      <div className="h-72 bg-purple-900"></div>



      <div className="max-w-5xl mx-auto p-8">


        <h1 className="text-5xl font-bold">

          {story.title}

        </h1>




        <p className="text-gray-400 mt-2">


          <Link

            href={`/author/${story.authorId}`}

            className="text-purple-400 hover:underline"

          >

            By {story.authorName}

          </Link>


        </p>





        <div className="mt-4 flex gap-3">


          <span className="bg-purple-700 px-4 py-2 rounded-full">

            {story.genre}

          </span>



          {story.premium && (

            <span className="bg-yellow-600 px-4 py-2 rounded-full">

              💎 Premium

            </span>

          )}



        </div>





        <p className="mt-8 text-lg text-gray-300">

          {story.description}

        </p>





        <button

          onClick={toggleBookmark}

          className={`mt-8 px-6 py-3 rounded-lg ${
            
            bookmarked

            ? "bg-green-600 hover:bg-green-700"

            : "bg-blue-600 hover:bg-blue-700"

          }`}

        >

          {
            bookmarked
            ? "❌ Remove Bookmark"
            : "⭐ Bookmark Story"
          }


        </button>





        <div className="mt-12">


          <h2 className="text-3xl font-bold mb-6">

            Chapters

          </h2>





          {
            chapters.length === 0 ? (

              <p className="text-gray-400">

                No chapters available.

              </p>


            ) : (


              chapters.map(
                (chapter,index)=>(


                <Link

                  key={chapter.id}

                  href={`/story/read/${chapter.id}`}

                  className="block bg-gray-900 hover:bg-gray-800 rounded-xl p-5 mb-4"

                >

                  <h3 className="font-bold text-xl">

                    Chapter {index+1}

                  </h3>


                  <p className="text-gray-400">

                    {chapter.title}

                  </p>


                </Link>


                )

              )


            )

          }



        </div>


      </div>


    </main>

  );

}