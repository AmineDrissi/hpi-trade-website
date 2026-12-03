import Image, { type StaticImageData } from "next/image";
import type { ComponentPropsWithoutRef } from "react";
import logo from "@/assets/logo.jpeg";
import compositionPoster from "@/assets/generated/composition-poster.png";
import glassMood from "@/assets/generated/glass-mood.png";
import heroRitual from "@/assets/generated/hero-ritual-scene.png";
import ingredientMacro from "@/assets/generated/ingredient-macro.png";
import originSource from "@/assets/generated/origin-source.png";
import packagingSystem from "@/assets/generated/packaging-system.png";
import productButter from "@/assets/generated/product-butter.png";
import productCreme from "@/assets/generated/product-creme.png";
import productOil from "@/assets/generated/product-oil.png";
import skinGlow from "@/assets/generated/skin-glow.png";
import { cn } from "@/lib/utils";

type VisualProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  id?: string;
};

type ProductVariant = "butter" | "creme" | "oil";

type BrandVariant =
  | "identity"
  | "source"
  | "ritual"
  | "vessel"
  | "packaging"
  | "scent"
  | "harvest"
  | "skin";

type ProductVisualProps = VisualProps & {
  variant: ProductVariant;
};

type BrandWorldProps = VisualProps & {
  variant: BrandVariant;
};

const productImages = {
  butter: productButter,
  creme: productCreme,
  oil: productOil,
} satisfies Record<ProductVariant, StaticImageData>;

const brandImages = {
  identity: logo,
  source: originSource,
  ritual: productButter,
  vessel: glassMood,
  packaging: packagingSystem,
  scent: productOil,
  harvest: originSource,
  skin: skinGlow,
} satisfies Record<BrandVariant, StaticImageData>;

const brandPositions = {
  identity: "object-center",
  source: "object-center",
  ritual: "object-center",
  vessel: "object-center",
  packaging: "object-center",
  scent: "object-center",
  harvest: "object-center",
  skin: "object-center",
} satisfies Record<BrandVariant, string>;

function RasterVisual({
  src,
  className,
  imageClassName,
  sizes = "100vw",
  priority = false,
  ...props
}: VisualProps & {
  src: StaticImageData;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <span
      aria-hidden
      {...props}
      className={cn("relative block overflow-hidden", className)}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imageClassName)}
      />
    </span>
  );
}

export function HeroRitualScene(props: VisualProps) {
  return (
    <RasterVisual
      src={heroRitual}
      priority
      imageClassName="object-center"
      sizes="(min-width: 1024px) 620px, 90vw"
      {...props}
    />
  );
}

export function ProductIllustration({ variant, ...props }: ProductVisualProps) {
  return (
    <RasterVisual
      src={productImages[variant]}
      imageClassName="object-center"
      sizes="(min-width: 768px) 34vw, 92vw"
      {...props}
    />
  );
}

export function OriginIllustration(props: VisualProps) {
  return (
    <RasterVisual
      src={originSource}
      imageClassName="object-center"
      sizes="(min-width: 1024px) 52vw, 92vw"
      {...props}
    />
  );
}

export function CompositionPoster(props: VisualProps) {
  return (
    <RasterVisual
      src={compositionPoster}
      imageClassName="object-center"
      sizes="(min-width: 1024px) 36vw, 92vw"
      {...props}
    />
  );
}

export function BrandWorldVisual({ variant, ...props }: BrandWorldProps) {
  return (
    <RasterVisual
      src={brandImages[variant]}
      imageClassName={cn(brandPositions[variant], variant === "identity" && "scale-125")}
      sizes="(min-width: 1024px) 360px, 82vw"
      {...props}
    />
  );
}

export function IngredientMacro(props: VisualProps) {
  return (
    <RasterVisual
      src={ingredientMacro}
      imageClassName="object-center"
      sizes="(min-width: 1024px) 36vw, 92vw"
      {...props}
    />
  );
}
