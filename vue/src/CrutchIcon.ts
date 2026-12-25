import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CrutchIcon = defineComponent({
  name: 'CrutchIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(24 24 24)' }, [
          h('path', { d: 'M16 12Q15 25 24 31Q33 25 32 12M24 30V41', fill: 'none', 'stroke-width': sw(3.5) }),
          h('path', { d: 'M17 20H31', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }),
          h('path', { d: 'M12 9Q24 12 36 9L36 14Q24 17 12 14Z', fill: '#E9C46A', 'stroke-width': sw(3) }),
          h('path', { d: 'M22 41H26', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }),
        ]),
      );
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

export default CrutchIcon;
