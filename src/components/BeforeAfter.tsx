import Image from "next/image";

export function BeforeAfter() {
  return (
    <div className="before-after">
      <figure>
        <Image
          src="/images/before-nesting.jpg"
          alt="Open access beneath solar panels with nesting material packed under the array"
          width={1200}
          height={800}
          sizes="(max-width: 800px) 100vw, 50vw"
        />
        <figcaption>Before</figcaption>
      </figure>
      <figure>
        <Image
          src="/images/after-mesh.jpg"
          alt="The same style of solar array with discrete bird-protection mesh installed around the perimeter"
          width={1200}
          height={800}
          sizes="(max-width: 800px) 100vw, 50vw"
        />
        <figcaption>After</figcaption>
      </figure>
    </div>
  );
}
