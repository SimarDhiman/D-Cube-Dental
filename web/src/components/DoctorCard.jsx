import Image from 'next/image';
import './DoctorCard.css';

export default function DoctorCard({ doctor, detailed = false }) {
  return (
    <article className={`dc-doc${detailed ? ' dc-doc--detailed' : ''}`}>
      <div className="dc-doc__media">
        <Image
          src={doctor.image}
          alt={`${doctor.name}, ${doctor.role}`}
          width={440}
          height={520}
          sizes="(max-width: 700px) 100vw, 25vw"
        />
      </div>
      <div className="dc-doc__body">
        <h3>{doctor.name}</h3>
        <p className="dc-doc__cred">{doctor.credentials}</p>
        <p className="dc-doc__role">{doctor.role}</p>
        {detailed && doctor.experience && (
          <p className="dc-doc__exp">{doctor.experience}</p>
        )}
        {detailed && doctor.fellowship && (
          <p className="dc-doc__fellowship">{doctor.fellowship}</p>
        )}
        {detailed && <p className="dc-doc__bio">{doctor.bio}</p>}
        {detailed && doctor.focus?.length > 0 && (
          <ul className="dc-doc__focus">
            {doctor.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
