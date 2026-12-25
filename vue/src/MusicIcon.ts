import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MusicIcon = defineComponent({
  name: 'MusicIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M16 29V12L38 7V28', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '12', cy: '35', r: '7', fill: '#E76F51' }));
      children.push(h('circle', { cx: '34', cy: '32', r: '7', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M16 18L37 13', fill: 'none', stroke: '#264653', 'stroke-width': sw(5) }));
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

export default MusicIcon;
