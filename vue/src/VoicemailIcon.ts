import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VoicemailIcon = defineComponent({
  name: 'VoicemailIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M14 33H34', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '14', cy: '25', r: '8.5', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '34', cy: '25', r: '8.5', fill: '#E76F51' }));
      children.push(h('circle', { cx: '14', cy: '25', r: '3.8', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '25', r: '3.8', fill: '#FFFFFF', stroke: 'none' }));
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

export default VoicemailIcon;
