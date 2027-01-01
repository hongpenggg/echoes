import type { ThinkerProfile } from '../../../domain/library.js';
import { profile as ada_lovelace } from './ada_lovelace.js';
import { profile as adam_smith } from './adam_smith.js';
import { profile as benjamin_franklin } from './benjamin_franklin.js';
import { profile as caesar } from './caesar.js';
import { profile as churchill } from './churchill.js';
import { profile as confucius } from './confucius.js';
import { profile as daenerys } from './daenerys.js';
import { profile as dante } from './dante.js';
import { profile as darwin } from './darwin.js';
import { profile as einstein } from './einstein.js';
import { profile as fdr } from './fdr.js';
import { profile as feynman } from './feynman.js';
import { profile as freud } from './freud.js';
import { profile as hemingway } from './hemingway.js';
import { profile as hobbes } from './hobbes.js';
import { profile as ibn_sina } from './ibn_sina.js';
import { profile as jung } from './jung.js';
import { profile as kant } from './kant.js';
import { profile as karl_marx } from './karl_marx.js';
import { profile as machiavelli } from './machiavelli.js';
import { profile as marie_curie } from './marie_curie.js';
import { profile as mark_twain } from './mark_twain.js';
import { profile as napoleon } from './napoleon.js';
import { profile as nietzsche } from './nietzsche.js';
import { profile as oscar_wilde } from './oscar_wilde.js';
import { profile as plato } from './plato.js';
import { profile as rbg } from './rbg.js';
import { profile as richelieu } from './richelieu.js';
import { profile as rumi } from './rumi.js';
import { profile as shakespeare } from './shakespeare.js';
import { profile as sherlock } from './sherlock.js';
import { profile as simone_de_beauvoir } from './simone_de_beauvoir.js';
import { profile as socrates } from './socrates.js';
import { profile as sun_tzu } from './sun_tzu.js';
import { profile as turing } from './turing.js';
import { profile as tyrion } from './tyrion.js';
import { profile as tywin } from './tywin.js';
import { profile as varys } from './varys.js';
import { profile as victor_hugo } from './victor_hugo.js';
import { profile as voltaire } from './voltaire.js';

/** Long text, so load this from lazy components only. */
export const PROFILES: readonly ThinkerProfile[] = [
  ada_lovelace,
  adam_smith,
  benjamin_franklin,
  caesar,
  churchill,
  confucius,
  daenerys,
  dante,
  darwin,
  einstein,
  fdr,
  feynman,
  freud,
  hemingway,
  hobbes,
  ibn_sina,
  jung,
  kant,
  karl_marx,
  machiavelli,
  marie_curie,
  mark_twain,
  napoleon,
  nietzsche,
  oscar_wilde,
  plato,
  rbg,
  richelieu,
  rumi,
  shakespeare,
  sherlock,
  simone_de_beauvoir,
  socrates,
  sun_tzu,
  turing,
  tyrion,
  tywin,
  varys,
  victor_hugo,
  voltaire,
];

const byId = new Map(PROFILES.map((p) => [p.id, p]));
export const getProfile = (id: string): ThinkerProfile | undefined => byId.get(id);
