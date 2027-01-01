import { lazy, Suspense, useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { isComplete } from '../../domain/formats.js';
import { lessonForReport } from '../../domain/learning.js';
import type { DebateSession } from '../../domain/session.js';
import { reopenDebate } from '../../services/debate/orchestrator.js';
import { downloadFile, fileSlug, sessionToMarkdown } from '../../services/exportSession.js';
import { createSession, deleteSession, sessionTitle } from '../../services/sessions.js';
import { Button, ButtonLink, ConfirmDialog } from '../ui/index.js';
import { Note } from './Note.js';

const Lesson = lazy(() => import('./Lesson.js'));

export function Actions({ session }: { session: DebateSession }) {
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const file = fileSlug(sessionTitle(session));
  const active = session.status === 'active';
  const lesson = lessonForReport(session);

  const again = () => {
    const next = createSession({
      thinkerId: session.thinkerId,
      topic: session.topic,
      proposition: session.proposition,
      format: session.format,
      difficulty: session.difficulty,
      learningObjective: session.learningObjective,
      position: session.position,
      customPosition: session.customPosition,
    });
    void navigate(`/debate/${next.id}`);
  };

  return (
    <Note title="What next">
      <div className="flex flex-wrap gap-3">
        {active ? (
          <ButtonLink to={`/debate/${session.id}`} variant="secondary">
            Continue the debate
          </ButtonLink>
        ) : (
          !isComplete(session.format, session.progress) && (
            <Button
              variant="secondary"
              onClick={() => {
                reopenDebate(session.id);
                void navigate(`/debate/${session.id}`);
              }}
            >
              Reopen this debate
            </Button>
          )
        )}
        <Button variant="secondary" onClick={again}>
          Debate this again
        </Button>
        <ButtonLink
          to={`/journey/journal/new?type=reflection&session=${session.id}`}
          variant="secondary"
        >
          Write a reflection
        </ButtonLink>
        {session.messages.length > 0 && (
          <>
            <ButtonLink to={`/debate/${session.id}/replay`} variant="secondary">
              Replay the debate
            </ButtonLink>
            <ButtonLink to={`/debate/${session.id}/map`} variant="secondary">
              Argument map
            </ButtonLink>
          </>
        )}
      </div>
      {lesson && (
        <Suspense fallback={null}>
          <Lesson {...lesson} />
        </Suspense>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          variant="quiet"
          size="sm"
          icon={<Download size={16} aria-hidden="true" />}
          onClick={() => downloadFile(`${file}.md`, sessionToMarkdown(session), 'text/markdown')}
        >
          Export as Markdown
        </Button>
        <Button
          variant="quiet"
          size="sm"
          icon={<Download size={16} aria-hidden="true" />}
          onClick={() =>
            downloadFile(`${file}.json`, JSON.stringify(session, null, 2), 'application/json')
          }
        >
          Export as JSON
        </Button>
        <Button
          variant="quiet"
          size="sm"
          className="text-ember!"
          icon={<Trash2 size={16} aria-hidden="true" />}
          onClick={() => setConfirming(true)}
        >
          Delete debate
        </Button>
      </div>
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={() => {
          void navigate('/journey');
          deleteSession(session.id);
        }}
        title="Delete this debate?"
        confirmLabel="Delete"
        cancelLabel="Keep it"
        danger
      >
        The transcript and its feedback will be removed from this browser. This cannot be undone.
      </ConfirmDialog>
    </Note>
  );
}
