import { db }   from "./firebase-config.js";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  where
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

// ── Submit a question to Firestore ──────────────────────────────────────────
export async function submitQuestion(user, questionText, subject) {
  const docRef = await addDoc(collection(db, "questions"), {
    uid:       user.uid,
    email:     user.email,
    question:  questionText.trim(),
    subject:   subject.trim() || "General",
    status:    "pending",       // pending | answered
    answer:    null,
    createdAt: serverTimestamp()
  });
  return docRef.id;
}

// ── Listen to the current user's questions in real time ────────────────────
export function listenMyQuestions(uid, callback) {
  const q = query(
    collection(db, "questions"),
    where("uid", "==", uid),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snapshot) => {
    const questions = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    callback(questions);
  });
}
