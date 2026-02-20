import { test, expect } from "bun:test"
import { convertCircuitJsonToPcbSvg } from "lib"

test("silkscreen text knockout with custom padding and rotation", () => {
  const knockoutWithPaddingAndRotation = convertCircuitJsonToPcbSvg([
    {
      type: "pcb_board",
      pcb_board_id: "pcb_board_0",
      width: 40,
      height: 40,
      center: { x: 0, y: 0 },
      num_layers: 2,
    },
    {
      type: "pcb_silkscreen_text",
      layer: "top",
      pcb_silkscreen_text_id: "pcb_silkscreen_text_0",
      font: "tscircuit2024",
      font_size: 2,
      pcb_component_id: "pcb_generic_component_0",
      anchor_position: { x: 0, y: 0 },
      anchor_alignment: "center",
      text: "ROTATED KNOCKOUT",
      is_knockout: true,
      ccw_rotation: 45,
      knockout_padding: {
        top: 1,
        bottom: 1,
        left: 2,
        right: 2
      }
    },
  ])

  expect(knockoutWithPaddingAndRotation).toMatchSvgSnapshot(
    import.meta.path,
    "silkscreen-knockout-padding-rotation",
  )
})
