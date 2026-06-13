// app/components/ComponentRenderer.tsx
export const ComponentRenderer = ({ comp, index }: { comp: any; index: number }) => {
  const linkUrl = comp.style?.linkUrl || '#';
  const baseClasses = "mx-auto w-full transition-all duration-300";

  switch (comp.type) {
    case 'heading':
      return <h1 key={comp.id} style={comp.style} className={`${baseClasses} break-words`}>{comp.content}</h1>;
    case 'button':
    case 'call':
      return (
        <a key={comp.id} href={linkUrl} style={comp.style} className={`${baseClasses} block text-center rounded-xl p-4 shadow-md hover:scale-[1.02]`}>
          {comp.content}
        </a>
      );
    case 'image':
      return <img key={comp.id} src={comp.content} style={comp.style} className={`${baseClasses} rounded-2xl shadow-lg my-2`} />;
    default:
      return <div key={comp.id} style={comp.style} className={`${baseClasses} break-words`}>{comp.content}</div>;
  }
};