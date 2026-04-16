export default function NarrativeSummary({ narrative }) {
  const paragraphs = narrative.split('\n\n')

  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="text-gray-700 leading-relaxed">
          {paragraph}
        </p>
      ))}
    </div>
  )
}
