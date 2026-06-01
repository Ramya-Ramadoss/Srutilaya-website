const SectionDivider = () => {
  return (
    <div className="flex items-center justify-center py-12 opacity-80">
      <div className="h-[1px] w-24 bg-gold"></div>
      <div className="mx-4 text-vermilion">
        {/* Simple geometric representation of a kolam/temple motif */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L15 9h7l-5.5 4.5 2 7.5L12 17l-6.5 4 2-7.5L2 9h7l3-7z" fill="currentColor" />
        </svg>
      </div>
      <div className="h-[1px] w-24 bg-gold"></div>
    </div>
  );
};

export default SectionDivider;
