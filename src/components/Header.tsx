import logo from "@/assets/logo.svg"

export function Header() {
  return (
    <div className="flex h-[200px] w-full items-center justify-center bg-zinc-950">
      <picture>
        <img alt="" height={48} src={logo} width={126} />
      </picture>
    </div>
  )
}
