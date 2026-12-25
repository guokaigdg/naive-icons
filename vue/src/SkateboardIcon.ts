import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SkateboardIcon = defineComponent({
  name: 'SkateboardIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(34 24 24)' }, [
          h('path', { d: 'M14 12V17M34 12V17M14 32V37M34 32V37', fill: 'none', 'stroke-width': sw(5) }),
          h('path', { d: 'M15 16C15 0 33 0 33 16L30 33L33 41L24 39L15 41L18 33Z', fill: '#2A9D8F' }),
          h('path', { d: 'M17 16L31 22L30 27L18 22Z', fill: '#E9C46A', stroke: 'none' }),
          h('circle', { cx: '21', cy: '13', r: '1.5', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '27', cy: '13', r: '1.5', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '22', cy: '34', r: '1.5', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '26', cy: '34', r: '1.5', fill: '#FAEDCD', stroke: 'none' }),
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

export default SkateboardIcon;
