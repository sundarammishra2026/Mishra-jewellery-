function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-12">
      <p className="text-yellow-600 font-semibold uppercase tracking-[4px]">
        {subtitle}
      </p>

      <h2 className="text-4xl font-bold text-gray-900 mt-2">
        {title}
      </h2>
    </div>
  );
}

export default SectionTitle;