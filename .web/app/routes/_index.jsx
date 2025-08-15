

import { Fragment, useCallback, useContext, useEffect } from "react"
import { Flex as RadixThemesFlex, Heading as RadixThemesHeading, TextField as RadixThemesTextField } from "@radix-ui/themes"
import { EventLoopContext, StateContexts } from "$/utils/context"
import { Event } from "$/utils/state"
import { jsx } from "@emotion/react"



function Textfield__root_68820912843781511592302152011025619031 () {
  
  const [addEvents, connectErrors] = useContext(EventLoopContext);


  const on_change_7631178da1f11e94a9a4e41ae302dd3c = useCallback(((_e) => (addEvents([(Event("reflex___state____state.app_reflex___app_reflex____state.cambiar_nombre", ({ ["nuevo_nombre"] : _e["target"]["value"] }), ({  })))], [_e], ({  })))), [addEvents, Event])



  
  return (
    jsx(RadixThemesTextField.Root,{onChange:on_change_7631178da1f11e94a9a4e41ae302dd3c,placeholder:"Escribe tu nombre"},)

  )
}

function Heading_235679330109818543328235487475793362286 () {
  
  const reflex___state____state__app_reflex___app_reflex____state = useContext(StateContexts.reflex___state____state__app_reflex___app_reflex____state)





  
  return (
    jsx(
RadixThemesHeading,
{size:"3"},
("\u00a1Hola, "+reflex___state____state__app_reflex___app_reflex____state.nombre_rx_state_+"!")
,)
  )
}

export default function Component() {
    




  return (
    jsx(
Fragment,
{},
jsx(
RadixThemesFlex,
{css:({ ["display"] : "flex", ["alignItems"] : "center", ["justifyContent"] : "center", ["height"] : "100vh" })},
jsx(
RadixThemesFlex,
{align:"start",className:"rx-Stack",css:({ ["padding"] : "10", ["borderRadius"] : "lg", ["boxShadow"] : "lg" }),direction:"column",gap:"4"},
jsx(Heading_235679330109818543328235487475793362286,{},)
,jsx(Textfield__root_68820912843781511592302152011025619031,{},)
,),),jsx(
"title",
{},
"AppReflex | Index"
,),jsx("meta",{content:"favicon.ico",property:"og:image"},)
,)
  )
}
