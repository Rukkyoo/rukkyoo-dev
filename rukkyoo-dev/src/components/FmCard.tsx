import { fmCard } from '../data/site';

const tier = (rating: number) => (rating >= 16 ? 'is-star' : rating >= 11 ? '' : 'is-low');

export function FmCard() {
  return (
    <div className="fm" aria-label="Football Manager style player card">
      <div className="fm__head">
        <img src="/art.png" alt="" width="56" height="51" loading="lazy" />
        <div>
          <p className="fm__name">{fmCard.name}</p>
          <p className="fm__pos">{fmCard.position}</p>
          <p className="fm__status">{fmCard.status}</p>
        </div>
      </div>
      <div className="fm__groups">
        {fmCard.groups.map((g) => (
          <div key={g.title}>
            <h4 className="fm__group">{g.title}</h4>
            <dl>
              {g.attributes.map((a) => (
                <div key={a.name} className="fm__row">
                  <dt>{a.name}</dt>
                  <dd className={tier(a.rating)}>{a.rating}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
