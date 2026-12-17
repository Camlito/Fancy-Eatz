import { recordFunnel, rememberPickCount } from './tastingTracking';
import CookingWalkthrough from './CookingWalkthrough';
import { useRef, useEffect, useMemo, useState } from 'react';
import { tastingPhotoPairs } from './tastingPhotography';

export type VersionRecipe = {
  title: string;
  note: string;
  mealType: string;
  diet: string;
  time: string;
  budget: string;
  category?: string;
  servings?: string;
  ingredients?: string[];
  method?: string[];
  image?: string;
};

export function signatureRecipe(recipe: VersionRecipe): VersionRecipe & { finish: string } {
  const portions = Math.max(1, Number.parseInt(recipe.servings || '4', 10) || 4);
  const scale = portions / 4;
  const dessert = /dessert/i.test(recipe.mealType + ' ' + recipe.category);
  const additions = dessert
    ? [`${scale} cup mixed berries for the Signature sauce`, `${scale} tbsp sugar for the Signature sauce`, `${scale} tsp lemon juice for the Signature sauce`]
    : [`${2 * scale} tbsp extra-virgin olive oil for the Signature finish`, `${scale} tbsp finely chopped fresh parsley for the Signature finish`, `${scale} tsp finely grated lemon zest for the Signature finish`];
  const finishingStep = dessert
    ? 'While the dessert sets or cools, simmer the additional berries, sugar and lemon juice in a small saucepan over medium-low heat for 5–7 minutes, stirring, until the berries soften. Mash, cool completely, then spoon the berry sauce beside each portion just before serving.'
    : 'While the main dish rests, mix the additional olive oil, parsley and lemon zest in a small bowl. Divide the dish among warm plates or shallow bowls, then drizzle the fresh herb oil lightly over each portion just before serving; keep the finish out of the cooking pan to preserve its color.';
  const finish = dessert
    ? 'Use chilled dessert plates. Spoon a small pool of berry sauce beside the dessert, leave the rim clean, and serve immediately after plating.'
    : 'Use warm shallow bowls or plates. Arrange the main component neatly, add the fresh herb finish sparingly, and wipe the rim before bringing it to the table.';
  return {
    ...recipe,
    title: `Fancy Eatz Signature ${recipe.title}`,
    note: dessert ? `${recipe.note} Elevated with a fresh berry sauce and a composed dessert presentation.` : `${recipe.note} Elevated with a fragrant lemon-herb oil and a restaurant-inspired presentation.`,
    ingredients: [...(recipe.ingredients || []), ...additions],
    method: [...(recipe.method || []), finishingStep],
    time: `${recipe.time} + 7 min finishing`,
    finish,
  };
}

export function RecipeVersionSelector({ value, onChange }: {
  value: 'classic' | 'signature';
  onChange: (value: 'classic' | 'signature') => void;
}) {
  return (
    <div className='version-selector' role='group' aria-label='Recipe version'>
      <button type='button' aria-pressed={value === 'classic'} onClick={() => onChange('classic')}>Classic</button>
      <button type='button' aria-pressed={value === 'signature'} onClick={() => onChange('signature')}>Fancy Eatz Signature</button>
    </div>
  );
}

export function MealPhoto({ title, version = 'classic', className = '', fallbackImage }: {
  title: string;
  version?: 'classic' | 'signature';
  className?: string;
  fallbackImage?: string;
}) {
  const originalTitle = title.replace(/^Fancy Eatz Signature /, '');
  const src = tastingPhotoPairs[originalTitle];
  if (!src && !fallbackImage) return <div className={`meal-version-photo meal-photo-placeholder ${className}`} role='img' aria-label={`Photo coming soon for ${originalTitle}`}><span>Fancy Eatz · {originalTitle}</span></div>;
  return <div className={`meal-version-photo ${className}`} role='img'
    aria-label={`${originalTitle}, ${version === 'classic' ? 'Classic' : 'Fancy Eatz Signature'} serving illustration`}
    style={{ backgroundImage: `url("${src || fallbackImage}")`, backgroundPosition: src ? (version === 'classic' ? 'left center' : 'right center') : 'center', backgroundSize: src ? undefined : 'cover' }} />;
}

type TastingState = { startedAt: number; picks: string[] };
const storageKey = 'fancy-eatz-tasting-v1';
const backupKey = storageKey + '-before-12-recipes';
const trialDuration = 7 * 24 * 60 * 60 * 1000;
const pickLimit = 3;
const pageSize = 6;

export default function RecipeTasting({ recipes, onJoin, onAddGroceries }: {
  recipes: VersionRecipe[];
  onJoin: () => void;
  onAddGroceries: (ingredients: string[], title: string) => void;
}) {
  const collection = useMemo(() => recipes.filter(recipe => recipe.ingredients?.length && recipe.method?.length).slice(0, 12), [recipes]);
  const [trial, setTrial] = useState<TastingState | null>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      return saved && Number.isFinite(saved.startedAt) && Array.isArray(saved.picks)
        ? { startedAt: saved.startedAt, picks: Array.from(new Set<string>((saved.picks as unknown[]).filter((title: unknown): title is string => typeof title === 'string' && collection.some(recipe => recipe.title === title)))).slice(0, pickLimit) } : null;
    } catch { return null; }
  });
  useEffect(() => {
    if (!trial) return;
    try {
      const previous = localStorage.getItem(storageKey);
      const normalized = JSON.stringify(trial);
      if (previous !== normalized) {
        if (previous && !localStorage.getItem(backupKey)) localStorage.setItem(backupKey, previous);
        localStorage.setItem(storageKey, normalized);
      }
    } catch { /* Selection controls still handle storage failures visibly. */ }
  }, [trial]);
  const [notice, setNotice] = useState('');
  const [now, setNow] = useState(Date.now());
  const [page, setPage] = useState(0);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [preview, setPreview] = useState<VersionRecipe | null>(null);
  const [version, setVersion] = useState<'classic' | 'signature'>('classic');
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  const expired = !!trial && now >= trial.startedAt + trialDuration;
  const remaining = trial ? Math.min(7, Math.max(0, Math.ceil((trial.startedAt + trialDuration - now) / 86400000))) : 7;
  const filtered = collection.filter(recipe =>
    (filter === 'All' || (filter === 'My 3' ? trial?.picks.includes(recipe.title) : recipe.mealType === filter)) &&
    (recipe.title + ' ' + recipe.note).toLowerCase().includes(query.trim().toLowerCase()));
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  const activeRecipe = preview && version === 'signature' ? signatureRecipe(preview) : preview;
  const picks = trial?.picks || [];
  useEffect(() => { rememberPickCount(trial?.picks.length || 0); }, [trial]);
  function savePicks(next: TastingState) {
    try { localStorage.setItem(storageKey, JSON.stringify(next)); }
    catch { setNotice('Your browser could not save your choices. Enable website storage and try again.'); return; }
    setTrial(next);
    return true;
  }
  const promptRef=useRef<HTMLDialogElement>(null);
  const [third,setThird]=useState<VersionRecipe|null>(null);
  const [saving,setSaving]=useState(false);
  const [pickError,setPickError]=useState('');
  async function finishThree(email:string) {
    if (!third || saving || expired || picks.length!==2) return;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setPickError('Enter a complete email address.'); return; }
    setSaving(true); setPickError('');
    const next={startedAt:trial?.startedAt || Date.now(),picks:[...picks,third.title]};
    try {
      const response=await fetch('/api/tasting-event',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event:'save_free_picks',email,recipes:next.picks}),signal:AbortSignal.timeout(20000)});
      if (!response.ok || (await response.json()).picksSaved!==true) throw Error();
      if (!savePicks(next)) {setPickError('Your email was saved. Enable browser storage to keep My 3 on this device.');return;}
      recordFunnel('three_picks',3);
      setNotice('Your three recipes are saved. Open My 3 to start cooking.');
      promptRef.current?.close();
      setThird(null);
      showMyPicks();
    } catch {setPickError('Could not confirm your save. Your first two picks are still here. Please try again.');}
    finally {setSaving(false);}
  }
  function choose(recipe: VersionRecipe) {
    if (expired) { setNotice('Your tasting has ended. Join the membership launch list for updates.'); return; }
    if (picks.includes(recipe.title)) return;
    if (picks.length >= pickLimit) { setNotice('Your three cards are selected. Remove a selection to choose a different dish.'); return; }
    if (picks.length===2) {
      setThird(recipe);setPickError('');
      promptRef.current?.showModal();
      return;
    }
    if (savePicks({ startedAt: trial?.startedAt || Date.now(), picks: [...picks, recipe.title] })) {
      if (!picks.length) recordFunnel('first_pick', 1);

      setNotice(`${recipe.title} added. ${pickLimit - picks.length - 1} choices left.`);
    }
  }
  function remove(recipe: VersionRecipe) {
    if (expired || !trial) return;
    if (savePicks({ ...trial, picks: picks.filter(title => title !== recipe.title) })) setNotice(`${recipe.title} removed. Choose another favorite.`);
  }
  function showMyPicks() {
    setPreview(null);
    setFilter('My 3');
    setQuery('');
    setPage(0);
    document.getElementById('tasting-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function openPreview(recipe: VersionRecipe) {
    setPreview(recipe);
    setVersion('classic');
    document.getElementById('recipe-tasting')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return (
    <section id='recipe-tasting' className='recipe-tasting' aria-label='Choose three from twelve recipes'>
      <div className='tasting-heading'>
        <div><p className='eyebrow'>YOUR THREE DELICIOUS PICKS</p><h2>12 dishes to discover.<br/><em>3 favorites to make yours.</em></h2><p>Choose three recipe cards for your seven-day tasting. Every card includes Classic and Fancy Eatz Signature.</p></div>
        <div className='tasting-summary'><strong>{picks.length} / {pickLimit}</strong><span>recipe cards selected</span><b>{expired ? 'Tasting ended' : trial ? `${remaining} days remaining` : 'Free · No card required'}</b><small>Selections are saved in this browser. Your seven days begin with your first selection.</small></div>
      </div>
      <dialog ref={promptRef} aria-labelledby="save-three-title" onCancel={e=>{if(saving)e.preventDefault();}} onClose={()=>{setThird(null);promptRef.current?.querySelector('form')?.reset();}} style={{width:'min(92vw,420px)',maxHeight:'90dvh',margin:'auto',padding:'22px',background:'#fff9ee',color:'#322319',border:0,borderRadius:18,boxShadow:'0 0 0 100vmax #190e08aa'}}>
        <form onSubmit={e=>{e.preventDefault();void finishThree(String(new FormData(e.currentTarget).get('email')||'').trim());}} style={{display:'grid',gap:12}}>
          <strong id="save-three-title" style={{fontSize:23}}>Save your 3 free recipes</strong>
          <div>{[...picks,third?.title].filter(Boolean).join(' • ')}</div>
          <div>We’ll save these picks with your email. Membership updates are optional and separate.</div>
          <label>Email address<input required name="email" type="email" autoComplete="email" maxLength={254} style={{display:'block',width:'100%',padding:12,background:'white',color:'#211a15',border:'1px solid #876c53',borderRadius:8}}/></label>
          {pickError && <div role="alert">{pickError}</div>}
          <button type="submit" disabled={saving} className="primary">{saving?'Saving…':'Save my 3 free recipes'}</button>
          <button type="button" disabled={saving} onClick={()=>promptRef.current?.close()} style={{background:'transparent',color:'#503620',border:0}}>Back to recipes</button>
        </form>
      </dialog>
      <div className='tasting-picks-bar'>
        <button className='primary' onClick={showMyPicks}>My 3 · {picks.length} saved</button>
        <span>{expired ? 'Tasting ended' : trial ? `${remaining} days remaining` : 'Free for 7 days'}</span>
      </div>
      <p className='tasting-status' role='status'>{notice || 'Browse six dishes at a time. Preview a recipe, then add the ones you love.'}</p>
      {activeRecipe && preview ? <article className='tasting-detail' aria-label='Tasting recipe detail'>
        <button className='tasting-back' onClick={() => setPreview(null)}>← Back to the 12 tasting recipes</button>
        <div className='tasting-detail-layout'>
          <div><div className='tasting-compare' aria-label='Classic and Signature side-by-side comparison'>
            <figure><MealPhoto title={preview.title} version='classic' fallbackImage={preview.image} /><figcaption>Classic</figcaption></figure>
            <figure><MealPhoto title={preview.title} version='signature' fallbackImage={preview.image} /><figcaption>Fancy Eatz Signature</figcaption></figure>
          </div><small className='photo-caption'>AI-created serving illustrations</small><p>{signatureRecipe(preview).finish}</p></div>
          <div><RecipeVersionSelector value={version} onChange={setVersion} /><p className='eyebrow'>{activeRecipe.mealType} · {activeRecipe.time}</p><h3>{activeRecipe.title}</h3><p>{activeRecipe.note}</p><p>Servings: {activeRecipe.servings || 'See ingredients'}</p>
            <button className='primary' disabled={expired || (!picks.includes(preview.title) && picks.length >= pickLimit)} onClick={() => picks.includes(preview.title) ? remove(preview) : choose(preview)}>{picks.includes(preview.title) ? 'Remove from My 3' : 'Add to My 3'}</button>
          </div>
        </div>
        <CookingWalkthrough key={preview.title} title={preview.title} version={version} />
        <div className='tasting-directions' aria-label='Illustrated Guide recipe instructions'><div><h4>Illustrated Guide · Ingredients</h4><ul>{activeRecipe.ingredients?.map(item => <li key={item}>{item}</li>)}</ul></div><div><h4>Illustrated Guide · Step-by-step directions</h4><ol>{activeRecipe.method?.map(step => <li key={step}>{step}</li>)}</ol>{version === 'signature' && <div className='tasting-finish'><b>Your Signature finish</b><p>{signatureRecipe(preview).finish}</p></div>}</div></div>
        <button className='primary' onClick={() => onAddGroceries(activeRecipe.ingredients || [], activeRecipe.title)}>Add Ingredients to Grocery List</button>
      </article> : <>
        <div id='tasting-results' className='tasting-controls'><label><span>Search these 12 dishes</span><input value={query} placeholder='Chicken, pasta, dessert…' onChange={event => { setQuery(event.target.value); setPage(0); }} /></label><div className='tasting-filters' role='group' aria-label='Tasting recipe filter'>{['All', ...Array.from(new Set(collection.map(recipe => recipe.mealType))), 'My 3'].map(name => <button key={name} aria-pressed={filter === name} onClick={() => { setFilter(name); setPage(0); }}>{name}</button>)}</div></div>
        <div className='tasting-grid'>{filtered.slice(currentPage * pageSize, (currentPage + 1) * pageSize).map(recipe => {
          const selected = picks.includes(recipe.title);
          return <article className={`tasting-card${selected ? ' picked' : ''}`} key={recipe.title}>
            <button className='tasting-image-button' aria-label={`Preview ${recipe.title}`} onClick={() => openPreview(recipe)}><MealPhoto title={recipe.title} fallbackImage={recipe.image} />{selected && <span className='picked-label'>✓ In My 3</span>}</button>
            <div><small>{recipe.mealType} · {recipe.time}</small><h3>{recipe.title}</h3><p>{recipe.note}</p><span className='two-versions'>Classic + Signature included</span><button className='tasting-preview-button' onClick={() => openPreview(recipe)}>Preview Both Versions</button><button className={selected ? 'ghost' : 'primary'} disabled={expired || (!selected && picks.length >= pickLimit)} onClick={() => selected ? remove(recipe) : choose(recipe)}>{selected ? 'Remove from My 3' : 'Add to My 3'}</button></div>
          </article>;
        })}</div>
        {filtered.length === 0 && <p className='tasting-empty'>{filter === 'My 3' ? 'Your selected recipes will appear here.' : 'No match in this tasting collection. Try another search.'}</p>}
        <nav className='tasting-pagination' aria-label='Tasting recipe pages'><button disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>← Previous</button><span>{filtered.length ? currentPage * pageSize + 1 : 0}–{Math.min((currentPage + 1) * pageSize, filtered.length)} of {filtered.length} dishes</span><button disabled={currentPage >= pageCount - 1} onClick={() => setPage(currentPage + 1)}>Next →</button></nav>
      </>}
      {picks.length === pickLimit && <div className='tasting-next'><div><h3>Your three recipes are ready.</h3><button className='primary' onClick={showMyPicks}>Open My 3</button></div><button className='ghost' onClick={onJoin}>Get Membership Updates</button></div>}
    </section>
  );
}
