import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { CaseStudyProject, DEFAULT_PROJECTS, ProjectId } from '../data/portfolioData';
import { OperationType, db, handleFirestoreError } from '../firebase';

export type EnquiryType = 'software' | 'automation' | 'ai-agents' | 'ml' | 'hardware';
export type EnquiryStatus = 'new' | 'reviewed' | 'archived';

export interface FirestoreEnquiry {
  id: string;
  name: string;
  email: string;
  enquiryType: EnquiryType;
  description: string;
  status: EnquiryStatus;
  createdAt: Timestamp | null;
}

interface FirestoreCaseStudyDoc {
  title: string;
  overview: string;
  demoUrl: string;
  problem: string;
  solution: string;
  mediaPlaceholder: string;
  contribution1Role: string;
  contribution1Text: string;
  contribution2Role: string;
  contribution2Text: string;
  updatedBy: string;
  updatedAt: unknown;
}

function clampText(value: string, maxLength: number, fallback = ''): string {
  const trimmed = value.trim();
  if (!trimmed && fallback) return fallback.slice(0, maxLength);
  return trimmed.slice(0, maxLength);
}

export async function loadProjectsFromFirestore(): Promise<Record<ProjectId, CaseStudyProject>> {
  const path = 'projects';
  try {
    const q = query(collection(db, path), limit(10));
    const snapshot = await getDocs(q);
    const merged: Record<ProjectId, CaseStudyProject> = {
      teleagent: { ...DEFAULT_PROJECTS.teleagent },
      'greviance-ai': { ...DEFAULT_PROJECTS['greviance-ai'] },
    };

    snapshot.forEach((docSnap) => {
      const id = docSnap.id as ProjectId;
      if (id !== 'teleagent' && id !== 'greviance-ai') return;
      const data = docSnap.data() as Partial<FirestoreCaseStudyDoc>;
      const base = DEFAULT_PROJECTS[id];
      merged[id] = {
        ...base,
        title: typeof data.title === 'string' && data.title ? data.title : base.title,
        overview: typeof data.overview === 'string' && data.overview ? data.overview : base.overview,
        demoUrl:
          typeof data.demoUrl === 'string' &&
          data.demoUrl.trim() &&
          !data.demoUrl.includes('[EDITABLE')
            ? data.demoUrl
            : base.demoUrl,
        problem: typeof data.problem === 'string' && data.problem ? data.problem : base.problem,
        solution: typeof data.solution === 'string' && data.solution ? data.solution : base.solution,
        mediaPlaceholder:
          typeof data.mediaPlaceholder === 'string'
            ? data.mediaPlaceholder
            : base.mediaPlaceholder,
        contributions: [
          {
            role:
              typeof data.contribution1Role === 'string' && data.contribution1Role
                ? data.contribution1Role
                : base.contributions[0].role,
            text:
              typeof data.contribution1Text === 'string' && data.contribution1Text
                ? data.contribution1Text
                : base.contributions[0].text,
          },
          {
            role:
              typeof data.contribution2Role === 'string' && data.contribution2Role
                ? data.contribution2Role
                : base.contributions[1].role,
            text:
              typeof data.contribution2Text === 'string' && data.contribution2Text
                ? data.contribution2Text
                : base.contributions[1].text,
          },
        ],
      };
    });

    return merged;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCaseStudyToFirestore(
  id: ProjectId,
  project: CaseStudyProject,
  adminUid: string
): Promise<void> {
  const path = `projects/${id}`;
  const defaults = DEFAULT_PROJECTS[id];

  const payload: FirestoreCaseStudyDoc = {
    title: clampText(project.title, 200, defaults.title),
    overview: clampText(project.overview, 2000, defaults.overview),
    demoUrl: clampText(project.demoUrl, 500, ''),
    problem: clampText(project.problem, 2000, defaults.problem),
    solution: clampText(project.solution, 2000, defaults.solution),
    mediaPlaceholder: clampText(project.mediaPlaceholder, 300, ''),
    contribution1Role: clampText(
      project.contributions[0]?.role || defaults.contributions[0].role,
      120,
      defaults.contributions[0].role
    ),
    contribution1Text: clampText(
      project.contributions[0]?.text || defaults.contributions[0].text,
      1500,
      defaults.contributions[0].text
    ),
    contribution2Role: clampText(
      project.contributions[1]?.role || defaults.contributions[1].role,
      120,
      defaults.contributions[1].role
    ),
    contribution2Text: clampText(
      project.contributions[1]?.text || defaults.contributions[1].text,
      1500,
      defaults.contributions[1].text
    ),
    updatedBy: clampText(adminUid, 128),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'projects', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function resetCaseStudyInFirestore(id: ProjectId): Promise<void> {
  const path = `projects/${id}`;
  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitEnquiryToFirestore(input: {
  name: string;
  email: string;
  enquiryType: EnquiryType;
  description: string;
}): Promise<void> {
  const enquiryId = `enq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `enquiries/${enquiryId}`;

  const payload = {
    name: clampText(input.name, 120),
    email: clampText(input.email, 200),
    enquiryType: input.enquiryType,
    description: clampText(input.description, 3000),
    status: 'new' as const,
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'enquiries', enquiryId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function loadEnquiriesFromFirestore(): Promise<FirestoreEnquiry[]> {
  const path = 'enquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        name: String(data.name || ''),
        email: String(data.email || ''),
        enquiryType: (data.enquiryType || 'software') as EnquiryType,
        description: String(data.description || ''),
        status: (data.status || 'new') as EnquiryStatus,
        createdAt: data.createdAt instanceof Timestamp ? data.createdAt : null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryStatusInFirestore(
  enquiryId: string,
  newStatus: EnquiryStatus
): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await updateDoc(doc(db, 'enquiries', enquiryId), { status: newStatus });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiryInFirestore(enquiryId: string): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await deleteDoc(doc(db, 'enquiries', enquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
