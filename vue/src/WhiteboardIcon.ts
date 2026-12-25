import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhiteboardIcon = defineComponent({
  name: 'WhiteboardIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 32V40M36 32V40M8 41H16M32 41H40', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '6', y: '8', width: '36', height: '26', rx: '4', fill: '#FFFFFF' }));
      children.push(h('path', { d: 'M14 26V22M21 26V17M28 26V20M35 26V14', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '18', y: '6', width: '12', height: '5', rx: '2', fill: '#E9C46A', 'stroke-width': sw(3) }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default WhiteboardIcon;
