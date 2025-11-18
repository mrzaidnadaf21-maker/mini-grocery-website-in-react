const Heading = ({ highlight, heading }) => {
  return (
    <div className="mx-auto w-fit">
      <h2 className=" text-zinc-800 md:text-5xl text-[2.5rem] font-bold">
        <span className="text-orange-500"> {highlight} </span>
        {heading}
      </h2>
      <div className=" w-39 ml-auto md:mt-4 mt-3 h-1 bg-orange-400"></div>
    </div>
  );
};

export default Heading;
