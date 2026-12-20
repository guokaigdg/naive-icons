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
      children.push(h('ellipse', { cx: '14', cy: '34', rx: '6.5', ry: '4.5', transform: 'rotate(-20 14 34)', fill: '#E76F51' }));
      children.push(h('ellipse', { cx: '30', cy: '29', rx: '6.5', ry: '4.5', transform: 'rotate(-20 30 29)', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M19 33 V10 L35 6 V28', stroke: '#264653', 'stroke-width': sw(3.5), fill: 'none' }));
      children.push(h('path', { d: 'M19 10 H35', stroke: '#264653', 'stroke-width': sw(5), fill: 'none' }));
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
