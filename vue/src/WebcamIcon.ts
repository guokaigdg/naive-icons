import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WebcamIcon = defineComponent({
  name: 'WebcamIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 36H35M18 34L24 28L30 34', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '24', cy: '20', r: '13', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '24', cy: '20', r: '7', fill: '#264653' }));
      children.push(h('circle', { cx: '22', cy: '20', r: '3', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('rect', { x: '10', y: '36', width: '28', height: '6', rx: '2', fill: '#264653' }));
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

export default WebcamIcon;
