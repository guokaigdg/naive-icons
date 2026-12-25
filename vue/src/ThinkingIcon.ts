import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThinkingIcon = defineComponent({
  name: 'ThinkingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '22', cy: '23', r: '17', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M12 18L20 15M28 17H34M18 28L26 27', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '19', cy: '20', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '21', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M13 34Q11 27 16 30L21 34L31 31Q37 31 34 36L24 41H18Z', fill: '#FAEDCD', 'stroke-width': sw(2.5) }));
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

export default ThinkingIcon;
