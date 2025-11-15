interface DecolarLogoProps {
  className?: string;
}

const DecolarLogo = ({ className = "h-8 w-8" }: DecolarLogoProps) => {
  return (
    <div className={`${className} relative`}>
      <img
        src="/decolar-logo.png"
        alt="Decolar Marketing"
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export default DecolarLogo;